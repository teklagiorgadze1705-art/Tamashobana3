const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");
const matches = html.match(/<script>([\s\S]*?)<\/script>/g);
if (!matches) {
  console.log("no script");
  process.exit(1);
}
matches.forEach((block, i) => {
  const code = block.replace(/^<script>/, "").replace(/<\/script>$/, "");
  try {
    new Function(code);
    console.log("script", i, "ok", code.length);
  } catch (err) {
    console.error("script", i, err.message);
    process.exit(1);
  }
});
