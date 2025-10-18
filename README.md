

````markdown
# 🧠 AI Content Rewriter

**AI Content Rewriter** is a simple yet powerful web app that can **summarize**, **rephrase**, and **simplify** any piece of text or web content.  
Whether you paste in raw text or drop a URL, the app intelligently rewrites it — saving you time and effort while keeping the original meaning intact.


## ✨ Features

- 🧩 **Summarize:** Condenses long content into clear, digestible summaries.  
- 🔁 **Rephrase:** Restyles text for tone and readability without losing context.  
- 🧠 **Simplify:** Makes complex writing easy to understand.  
- 🌐 **URL or Direct Input:** Works with both pasted text and webpage links.  
- ⚙️ **Full-Stack Setup:** Includes a Node.js/Express backend and a React frontend.  



## 🛠️ Tech Stack

**Frontend:**
- React  
- TailwindCSS  
- Vite  

**Backend:**
- Node.js  
- Express  
- AI/NLP API Integration (e.g. OpenAI or similar API)



## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/goodylove/ai-content-rewriter.git
cd ai-content-rewriter
````

### 2. Install Dependencies

#### Client

```bash
cd client
npm install
```

#### Server

```bash
cd server
npm install
```

### 3. Setup Environment Variables

Create `.env` files in both **client** and **server** directories.

#### Server `.env` example

```bash
PORT=5000
OPENAI_API_KEY=your_openai_api_key
```

#### Client `.env` example

```bash
VITE_API_URL=http://localhost:5000
```

### 4. Run the App

#### Start the server

```bash
cd server
npm run dev
```

#### Start the client

```bash
cd client
npm run dev
```

Then open **[http://localhost:5173](http://localhost:5173)** in your browser 🎉





##  Folder Structure

```
ai-content-rewriter/
│
├── client/             # React frontend (Vite + Tailwind)
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/             # Node.js backend (Express)
│   ├── src/
│   ├── package.json
│   └── .env
│
└── README.md
```



##  Example Use Cases

*  Rewrite long blog posts into short summaries
* Simplify academic papers for faster reading
* Rephrase content to improve clarity and tone
* Summarize web articles directly from their URLs





## 🪶 License

This project is licensed under the **MIT License**.
Feel free to use and modify it for personal or commercial projects.



## 💡 Author

**AI Content Rewriter** — built with ❤️ by goodylove (https://github.com/goodylove).

