const fs = require("node:fs");
const path = require("node:path");

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(src, dest, { recursive: true, force: true });
}

const root = process.cwd();
const standaloneDir = path.join(root, ".next", "standalone");

if (fs.existsSync(standaloneDir)) {
  copyDir(
    path.join(root, ".next", "static"),
    path.join(standaloneDir, ".next", "static")
  );
  copyDir(path.join(root, "public"), path.join(standaloneDir, "public"));
  copyDir(
    path.join(root, "src", "content", "blog-posts"),
    path.join(standaloneDir, "src", "content", "blog-posts")
  );
  if (fs.existsSync(path.join(root, "prisma", "dev.db"))) {
    fs.mkdirSync(path.join(standaloneDir, "prisma"), { recursive: true });
    fs.copyFileSync(
      path.join(root, "prisma", "dev.db"),
      path.join(standaloneDir, "prisma", "dev.db")
    );
  }
  console.log("Copied static assets, public folder, blog posts, and prisma DB into .next/standalone.");
} else {
  console.log("No .next/standalone directory found; skipping standalone asset copy.");
}
