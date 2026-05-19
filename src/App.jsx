import { useEffect, useState } from "react";
import HTMLFlipBook from "react-pageflip";

export default function App() {

  /* TEMAS */
  const [theme, setTheme] = useState("light");

  const themes = {
    light:
      "from-[#f7f7f7] via-[#e9efe9] to-[#dfe8df]",
    green:
      "from-[#dff5e2] via-[#eef7ef] to-[#ffffff]",
    dark:
      "from-[#101010] via-[#181818] to-[#202020]",
  };

  useEffect(() => {

    const handleScroll = () => {

      const scroll = window.scrollY;

      if (scroll < 700) {
        setTheme("light");
      } else if (scroll < 1700) {
        setTheme("green");
      } else {
        setTheme("dark");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  /* POSTS */
  const [posts, setPosts] = useState([

    {
      image:
        "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=1200&auto=format&fit=crop",

      author: "artevivida",

      text:
        "sobrevivendo no inferno • estética urbana.",
    },

  ]);

  /* INPUTS */
  const [image, setImage] = useState("");
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");

  /* SISTEMA DE CORREÇÃO */
  function cleanText(content) {

    return content
      .replace(/prr/gi, "poxa")
      .replace(/fds/gi, "forte")
      .replace(/carai/gi, "cara")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* PUBLICAR */
  function handlePost() {

    if (!image || !author || !text) {
      alert("Preencha tudo.");
      return;
    }

    /* FILTRO 18+ */
    const banned = [
      "18+",
      "sexo",
      "nude",
      "porn",
      "onlyfans",
      "nsfw",
    ];

    const blocked = banned.some((word) =>
      text.toLowerCase().includes(word)
    );

    if (blocked) {
      alert("Conteúdo não permitido.");
      return;
    }

    const correctedText = cleanText(text);

    setPosts([
      {
        image,
        author,
        text: correctedText,
      },
      ...posts,
    ]);

    setImage("");
    setAuthor("");
    setText("");
  }

  return (

    <div className="min-h-screen overflow-x-hidden relative text-[#111]">

      {/* FUNDO */}
      <div
        className={`fixed inset-0 bg-gradient-to-br ${themes[theme]} transition-all duration-1000`}
      />

      {/* GRID */}
      <div
        className="fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)",
          backgroundSize: "35px 35px",
        }}
      />

      {/* LUZES */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-green-300/20 rounded-full blur-[140px]" />

      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-[180px]" />

      <div className="relative z-10">

        {/* NAVBAR */}
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/40 border-b border-black/5">

          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

            <h1 className="uppercase font-black tracking-[0.4em] text-green-700 text-xs">
              arte vivida
            </h1>

            <div className="flex gap-6 text-[10px] uppercase tracking-[0.3em] text-black/60">

              <a href="#postar" className="hover:text-green-700 transition">
                postar
              </a>

              <a href="#manifesto" className="hover:text-green-700 transition">
                manifesto
              </a>

              <a href="#comunidade" className="hover:text-green-700 transition">
                comunidade
              </a>

            </div>

          </div>

        </nav>

        {/* HERO */}
        <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1543059080-f9b1272213d5?q=80&w=1600&auto=format&fit=crop"
            alt=""
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-20"
          />

          <div className="absolute inset-0 bg-white/60" />

          <div className="relative z-10 text-center max-w-5xl">

            <p className="uppercase tracking-[0.5em] text-green-700 mb-5 text-xs">
              revista digital colaborativa
            </p>

            <h1 className="text-[20vw] md:text-[10vw] leading-none font-black uppercase text-black">
              ARTE
            </h1>

            <h1 className="text-[20vw] md:text-[10vw] leading-none font-black uppercase text-green-700">
              VIVIDA
            </h1>

            <p className="mt-8 text-black/50 uppercase tracking-[0.3em] text-[10px]">
              dump cultural • música • fotografia • quebrada
            </p>

          </div>

        </section>

        {/* LIVRO */}
        <section
          id="postar"
          className="min-h-screen flex flex-col items-center justify-center px-4 py-24"
        >

          <div className="mb-12 text-center">

            <p className="uppercase tracking-[0.4em] text-green-700 mb-3 text-xs">
              criar publicação
            </p>

            <h2 className="text-5xl md:text-7xl font-black uppercase text-black">
              dump
            </h2>

          </div>

          <HTMLFlipBook
            width={420}
            height={580}
            showCover={false}
            mobileScrollSupport={false}
            clickEventForward={true}
            usePortrait={true}
            drawShadow={true}
          >

            {/* FOTO */}
            <div className="bg-white text-black p-7 flex flex-col justify-center border border-black/5">

              <p className="uppercase tracking-[0.3em] text-green-700 mb-5 text-xs">
                imagem
              </p>

              <label className="border border-green-200 rounded-[24px] p-6 bg-[#f4f4f4] cursor-pointer text-center hover:bg-[#ececec] transition">

                <p className="text-green-700 uppercase tracking-[0.3em] text-xs">
                  escolher imagem
                </p>

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {

                    const file = e.target.files[0];

                    if (file) {
                      setImage(URL.createObjectURL(file));
                    }
                  }}
                />

              </label>

              {image && (
                <img
                  src={image}
                  alt=""
                  className="w-full h-[220px] object-cover rounded-[24px] mt-5"
                />
              )}

            </div>

            {/* TEXTO */}
            <div className="bg-[#fafafa] text-black p-7 flex flex-col justify-center border border-black/5">

              <p className="uppercase tracking-[0.3em] text-green-700 mb-5 text-xs">
                descrição
              </p>

              <textarea
                placeholder="Texto / sentimento"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-white border border-black/10 p-4 outline-none h-40 text-xs rounded-[20px]"
              />

            </div>

            {/* ARTISTA */}
            <div className="bg-white text-black p-7 flex flex-col justify-center border border-black/5">

              <p className="uppercase tracking-[0.3em] text-green-700 mb-5 text-xs">
                artista
              </p>

              <input
                type="text"
                placeholder="Nome artístico"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-[#f5f5f5] border border-black/10 p-4 outline-none text-xs rounded-[20px]"
              />

            </div>

            {/* FINAL */}
            <div className="bg-[#f8f8f8] text-black flex flex-col items-center justify-center p-7 border border-black/5">

              <button
                onClick={handlePost}
                className="bg-green-700 text-white px-10 py-3 uppercase tracking-[0.3em] text-xs rounded-full hover:scale-105 transition"
              >
                Publicar
              </button>

            </div>

          </HTMLFlipBook>

        </section>

        {/* MANIFESTO */}
        <section
          id="manifesto"
          className="py-32 px-6 border-y border-black/5"
        >

          <div className="max-w-4xl mx-auto text-center">

            <p className="uppercase tracking-[0.4em] text-green-700 mb-6 text-xs">
              manifesto
            </p>

            <h2 className="text-4xl md:text-7xl font-black uppercase leading-tight text-black">

              arte nasce
              <span className="text-green-700">
                {" "}onde sobrevivem sonhos.
              </span>

            </h2>

            <p className="text-black/60 leading-8 mt-10 text-sm md:text-base">

              Uma revista colaborativa criada para transformar
              vivências em estética digital.

            </p>

          </div>

        </section>

        {/* COMUNIDADE */}
        <section
          id="comunidade"
          className="px-5 md:px-16 py-24"
        >

          <div className="mb-14">

            <p className="uppercase tracking-[0.4em] text-black/50 mb-3 text-xs">
              comunidade
            </p>

            <h2 className="text-5xl md:text-7xl font-black uppercase text-black">
              publicações
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">

            {posts.map((post, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[28px] border border-black/5 bg-white/70 backdrop-blur-xl hover:-translate-y-2 transition duration-500 shadow-lg"
              >

                <img
                  src={post.image}
                  alt=""
                  className="w-full h-[260px] object-cover"
                />

                <div className="p-5">

                  <p className="uppercase text-[10px] tracking-[0.3em] text-green-700">
                    @{post.author}
                  </p>

                  <p className="text-xs text-black/80 mt-4 leading-6">
                    {post.text}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </section>

      </div>

    </div>
  );
}