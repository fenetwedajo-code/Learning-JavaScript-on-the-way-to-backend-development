async function main() {
  await fs.writeFile("notes.txt", "Hello from Node\n");
  console.log("File written");
}

main();