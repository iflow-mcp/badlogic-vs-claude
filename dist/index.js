#!/usr/bin/env node
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

// Determine platform-specific binary name
let binaryName = 'mcp-server-';
const platform = os.platform();
const arch = os.arch();

if (platform === 'darwin') {
  binaryName += arch === 'arm64' ? 'darwin-arm64' : 'darwin-amd64';
} else if (platform === 'linux') {
  binaryName += 'linux-amd64';
} else if (platform === 'win32') {
  binaryName += 'windows-amd64.exe';
} else {
  console.error(`Unsupported platform: ${platform}`);
  process.exit(1);
}

// Get the path to the MCP server binary
const binaryPath = path.join(__dirname, '..', 'build', 'mcp', binaryName);

// Spawn the MCP server
const mcpServer = spawn(binaryPath, [], {
  stdio: ['inherit', 'inherit', 'inherit']
});

// Handle errors
mcpServer.on('error', (err) => {
  console.error(`Failed to start MCP server: ${err.message}`);
  console.error(`Binary path: ${binaryPath}`);
  process.exit(1);
});

// Forward exit code
mcpServer.on('exit', (code) => {
  process.exit(code);
});