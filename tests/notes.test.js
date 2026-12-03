import { jest } from "@jest/globals";

jest.unstable_mockModule("../src/db.js", () => ({
  insertDB: jest.fn(),
  getDB: jest.fn(),
  saveDB: jest.fn(),
}));

const { insertDB, getDB, saveDB } = await import("../src/db.js");
const { newNote, getAllNotes, removeNote } = await import("../src/notes.js");

beforeEach(() => {
  insertDB.mockClear();
  getDB.mockClear();
  saveDB.mockClear();
});

test("newNote inserts data and returns it", async () => {
  const note = "Test note";
  const tags = ["tag1", "tag2"];
  const data = {
    tags,
    content: note,
    id: Date.now(),
  };
  insertDB.mockResolvedValue(data);

  const result = await newNote(note, tags);
  expect(result).toEqual(data);
});

test("return all notes", async () => {
  const data = { notes: [] };
  getDB.mockResolvedValue(data);

  const result = await getAllNotes();

  expect(getDB).toHaveBeenCalledTimes(1);
  expect(result).toBe(data.notes);
});

test("removeNote does nothing if id is not found", async () => {
  const data = {
    notes: [
      { id: 1, content: "note 1" },
      { id: 2, content: "note 2" },
      { id: 3, content: "note 3" },
    ],
  };
  getDB.mockResolvedValue(data);

  const idToRemove = 4;
  const result = await removeNote(idToRemove);
  expect(saveDB).toHaveBeenCalledTimes(0);
  expect(result).toBeUndefined();
});

test("removeNote must return note if id exists", async () => {
  const data = {
    notes: [
      { id: 1, content: "note 1" },
      { id: 2, content: "note 2" },
      { id: 3, content: "note 3" },
    ],
  };
  getDB.mockResolvedValue(data);

  const idToRemove = 3;
  const notesToSave = data.notes.filter((note) => note.id !== idToRemove);
  const result = await removeNote(idToRemove);
  expect(saveDB).toHaveBeenCalledWith({ notes: notesToSave });
  expect(result).toEqual(idToRemove);
});
