# Redaktor

A minimal Arabic-first text editor built for writing Islamic and religious research articles.

## What it's for

Writing tafsir, religious articles, academic papers, and any Arabic scholarly content that needs proper RTL support and Quran citations built in.

## Features

- Insert a single ayah by typing `255:2` and pressing Enter
- Insert a range of ayat by typing `2:255-258` and pressing Enter
- Insert a full surah by typing `s:112` and pressing Enter
- Hover any ayah block to see a tooltip
- Search ayat by Arabic keyword using the sidebar
- Auto-saves to browser storage so you never lose your work

## Quran API

This editor is powered by a custom [Quran API](https://github.com/altaweelmustafa/Quran-API) that serves Hafs an Asim text with full tashkeel, built specifically for this project.


## Setup

```bash
npm install
```

Add your API key to `.env`:
```
VITE_API_KEY=your_key_here
```

Download the required fonts and place them in `public/fonts/`:
- [Amiri](https://fonts.google.com/specimen/Amiri)
- [Scheherazade New](https://fonts.google.com/specimen/Scheherazade+New)

```bash
npm run dev
```
