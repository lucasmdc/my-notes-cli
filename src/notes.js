import { insertDB, getDB, saveDB } from "./db.js";

export const newNote = async (note, tags) => {
  const newNote = {
    tags,
    id: Date.now(),
    content: note,
  };

  await insertDB(newNote);
  return newNote;
};

export const getAllNotes = async () => {
  const { notes } = await getDB();
  return notes;
};

export const findNotes = async (filter) => {
  const { notes } = await getDB();
  return notes.filter((note) =>
    note.content.toLowerCase().includes(filter.toLowerCase()),
  );
};

export const removeNote = async (id) => {
  const { notes } = await getDB();
  const match = notes.find((note) => note.id === id);

  if (match) {
    const newNotes = notes.filter((note) => note.id !== id);
    await saveDB({ notes: newNotes });
    return id;
  }
};

// O Autor disse que se trata de uma execução "barata"
// Além disse, não há nada depois do "await" a ser executado
// Por questão de parelismo causado por um único usuário,
// dependendo do qual rápido ele executará um comando de nota
// subsequente, preferi deixar como uma execução assíncrona

// const removeAllNotes = () => saveDB({notes: []})

export const removeAllNotes = async () => {
  await saveDB({ notes: [] });
};
