#!/usr/bin/env node
import { lstat, mkdir, mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

const repository = "satya00089/diagramwise-agent-skills";
const packageFiles = [
  "README.md",
  "plugin.json",
  "mcp.json",
  "skills/diagramwise/SKILL.md",
  "skills/diagramwise/references/client-setup.md",
  "skills/diagramwise/references/plugin-setup.md",
  "assets/diagramwise-logo.png",
];

function printUsage() {
  console.log(
    "Usage: node scripts/create-plugin.mjs --output <new-directory>\n" +
      "Creates a local Diagramwise plugin package. It does not connect an account or publish the plugin.",
  );
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  printUsage();
  process.exit(0);
}

const outputIndex = args.indexOf("--output");
if (outputIndex < 0 || !args[outputIndex + 1]) {
  printUsage();
  process.exitCode = 2;
} else {
  const output = resolve(args[outputIndex + 1]);
  const parent = dirname(output);
  let staging;

  try {
    try {
      await lstat(output);
      throw new Error("Output path already exists. Choose a new directory; existing files are never overwritten.");
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }

    await mkdir(parent, { recursive: true });
    staging = await mkdtemp(join(parent, ".diagramwise-plugin-"));

    const commitResponse = await fetch(
      "https://api.github.com/repos/" + repository + "/commits/main",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "diagramwise-plugin-generator",
        },
      },
    );
    if (!commitResponse.ok) {
      throw new Error("Could not resolve the latest Diagramwise package revision (HTTP " + commitResponse.status + ").");
    }

    const commit = await commitResponse.json();
    if (typeof commit.sha !== "string" || !commit.sha) {
      throw new Error("GitHub did not return a package revision.");
    }

    const rawBase =
      "https://raw.githubusercontent.com/" + repository + "/" + commit.sha + "/";
    const downloads = await Promise.allSettled(
      packageFiles.map(async (file) => {
        const response = await fetch(rawBase + file);
        if (!response.ok) {
          throw new Error("Could not download " + file + " (HTTP " + response.status + ").");
        }
        const destination = join(staging, file);
        const bytes = new Uint8Array(await response.arrayBuffer());
        const directory = dirname(destination);
        await mkdir(directory, { recursive: true });
        await writeFile(destination, bytes, { flag: "wx" });
      }),
    );
    const failedDownload = downloads.find((result) => result.status === "rejected");
    if (failedDownload?.status === "rejected") throw failedDownload.reason;

    await rename(staging, output);
    staging = undefined;
    console.log("Created Diagramwise plugin package at " + output);
    console.log("Next: install it in your chosen host and complete Diagramwise OAuth sign-in.");
    console.log("This creates local files only; it does not connect an account or publish a plugin.");
  } catch (error) {
    if (staging) await rm(staging, { recursive: true, force: true });
    console.error("Diagramwise plugin package was not created: " + error.message);
    process.exitCode = 1;
  }
}
