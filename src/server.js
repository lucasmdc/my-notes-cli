import fs from "node:fs/promises";
import http from "node:http";
import open from "open";

const interpolate = (html, data) => {
  // {{ notes }} => data.notes

  return html.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, placeholder) => {
    return data[placeholder] || "";
  });
};

const formatNotes = (notes) => {
  return notes
    .map((note) => {
      return `<div class="note">
      <p>${note.content}</p>
      <div class="tags">
        ${note.tags.map((tag) => `<span class="tag">${tag}</span>`)}
      </div>
    </div>`;
    })
    .join("\n");
};

const createServer = (notes) => {
  return http.createServer(async (req, res) => {
    const HTTP_PATH = new URL("./template.html", import.meta.url).pathname;
    const template = await fs.readFile(HTTP_PATH, "utf8");
    const html = interpolate(template, { notes: formatNotes(notes) });

    res.writeHead(200, {
      "Content-Type": "text/html",
    });
    res.end(html);
  });
};

export const start = (notes, port) => {
  const server = createServer(notes);
  server.listen(port, () => {
    const address = `http://localhost:${port}`;
    console.log(`Server running on ${address}`);

    open(address);
  });
};
