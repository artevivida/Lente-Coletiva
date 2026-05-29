import React, {
  useEffect,
  useState,
} from "react";

import {
  Camera,
  Sun,
  Moon,
} from "lucide-react";

export default function App() {

  // ==========================================
  // CATEGORIAS
  // ==========================================

  const categorias = [
    "Todos",
    "Natureza",
    "Cidade",
    "Pessoas",
    "Arte",
    "Viagem",
    "Comida",
    "Outros",
  ];

  // ==========================================
  // STATES
  // ==========================================

  const [darkMode, setDarkMode] =
    useState(false);

  const [categoria, setCategoria] =
    useState("Todos");

  const [posts, setPosts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [abrirModal, setAbrirModal] =
    useState(false);

  const [imagem, setImagem] =
    useState(null);

  const [preview, setPreview] =
    useState("");

  const [titulo, setTitulo] =
    useState("");

  const [nome, setNome] =
    useState("");

  const [categoriaNova, setCategoriaNova] =
    useState("Natureza");

  // ==========================================
  // LOCAL STORAGE
  // ==========================================

  useEffect(() => {

    const postsSalvos =
      localStorage.getItem(
        "posts-lente"
      );

    if (postsSalvos) {

      setPosts(
        JSON.parse(postsSalvos)
      );
    }

    setTimeout(() => {
      setLoading(false);
    }, 1200);

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "posts-lente",
      JSON.stringify(posts)
    );

  }, [posts]);

  // ==========================================
  // PUBLICAR FOTO
  // ==========================================

  function enviarFoto() {

    if (
      !imagem ||
      !titulo ||
      !nome
    ) {
      alert("preencha tudo");
      return;
    }

    const nova = {

      imagem: preview,

      titulo,

      nome,

      categoria:
        categoriaNova,
    };

    setPosts([
      nova,
      ...posts,
    ]);

    setAbrirModal(false);

    setImagem(null);

    setPreview("");

    setTitulo("");

    setNome("");
  }

  // ==========================================
  // PREVIEW IMAGEM
  // ==========================================

  function pegarImagem(e) {

    const file =
      e.target.files[0];

    if (!file) return;

    setImagem(file);

    setPreview(
      URL.createObjectURL(file)
    );
  }

  // ==========================================
  // APAGAR POST
  // ==========================================

  function apagarPost(index) {

    const novosPosts =
      posts.filter(
        (_, i) => i !== index
      );

    setPosts(novosPosts);
  }

  // ==========================================
  // FILTRO
  // ==========================================

  const postsFiltrados =
    categoria === "Todos"
      ? posts
      : posts.filter(
          (post) =>
            post.categoria ===
            categoria
        );

  // ==========================================
  // HTML
  // ==========================================

  return (

    <div
      className={`min-h-screen transition-all duration-500

      ${
        darkMode
          ? "bg-[#0a0a0a] text-white"
          : "bg-[#f5f5f5] text-black"
      }
      `}
    >

      {/* ==========================================
          NAVBAR
      ========================================== */}

      <header className={`sticky top-0 z-50 border-b px-6 py-4 flex items-center justify-between backdrop-blur-xl

      ${
        darkMode
          ? "bg-black/70 border-zinc-800"
          : "bg-white/70 border-zinc-200"
      }
      `}>

        {/* LOGO */}

        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center">

            <Camera size={22} />

          </div>

          <div>

            <h1 className="text-2xl md:text-3xl font-black">

              Lente Coletiva

            </h1>

            <p className="text-zinc-500 italic text-sm">

              revista colaborativa

            </p>

          </div>

        </div>

        {/* BOTÕES */}

        <div className="flex items-center gap-4">

          {/* DARK MODE */}

          <button

            onClick={() =>
              setDarkMode(!darkMode)
            }

            className={`w-12 h-12 rounded-full border flex items-center justify-center transition

            ${
              darkMode
                ? "bg-zinc-900 border-zinc-700"
                : "bg-white border-zinc-300"
            }
            `}
          >

            {darkMode ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}

          </button>

          {/* PUBLICAR */}

          <button

            onClick={() =>
              setAbrirModal(true)
            }

            className="bg-black text-white px-5 md:px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:scale-105 transition"
          >

            <Camera size={18} />

            <span className="hidden md:block">
              Publicar foto
            </span>

          </button>

        </div>

      </header>

      {/* ==========================================
          HERO
      ========================================== */}

      <section className="relative overflow-hidden">

        {/* FORMAS */}

        <div className="absolute inset-0 opacity-20">

          <div className="absolute top-20 left-20 w-60 h-60 border rounded-full" />

          <div className="absolute bottom-20 right-20 w-96 h-96 border rounded-full" />

          <div className="absolute top-40 right-60 w-20 h-20 border rotate-45" />

        </div>

        {/* TEXTO */}

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 text-center">

          <p className="uppercase tracking-[0.4em] text-sm mb-6 text-zinc-500">

            revista colaborativa

          </p>

          <h1 className="text-5xl md:text-7xl font-black mb-6">

            Lente{" "}

            <span className="font-light italic">

              Coletiva

            </span>

          </h1>

          <p className={`text-xl md:text-3xl max-w-4xl mx-auto leading-relaxed

          ${
            darkMode
              ? "text-zinc-400"
              : "text-zinc-600"
          }
          `}>

            Um espaço aberto para todos compartilharem seus olhares.
            Envie sua foto e faça parte da nossa revista.

          </p>

          <button

            onClick={() =>
              setAbrirModal(true)
            }

            className="mt-12 bg-black text-white px-10 py-5 rounded-full text-lg md:text-2xl font-bold hover:scale-105 transition flex items-center gap-4 mx-auto"
          >

            <Camera size={24} />

            Publicar minha foto

          </button>

          <p className="mt-8 text-zinc-500">

            {posts.length} fotos publicadas pela comunidade

          </p>

        </div>

      </section>

      {/* ==========================================
          CATEGORIAS
      ========================================== */}

      <div className={`sticky top-[88px] z-30 border-y px-6 py-5

      ${
        darkMode
          ? "bg-[#0a0a0a] border-zinc-800"
          : "bg-[#f5f5f5] border-zinc-200"
      }
      `}>

        <div className="flex gap-4 overflow-auto">

          {categorias.map((cat) => (

            <button
              key={cat}

              onClick={() =>
                setCategoria(cat)
              }

              className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition

              ${
                categoria === cat

                ? "bg-black text-white"

                : darkMode

                ? "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"

                : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300"
              }
              `}
            >

              {cat}

            </button>

          ))}

        </div>

      </div>

      {/* ==========================================
          POSTS
      ========================================== */}

      <section className="max-w-7xl mx-auto p-6">

        {/* LOADING */}

        {loading ? (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[1,2,3].map((item) => (

              <div
                key={item}

                className={`h-[420px] rounded-[35px] animate-pulse

                ${
                  darkMode
                    ? "bg-zinc-900"
                    : "bg-zinc-200"
                }
                `}
              />

            ))}

          </div>

        ) : postsFiltrados.length === 0 ? (

          // SEM POSTS

          <div className={`h-[500px] flex flex-col items-center justify-center text-center border-2 border-dashed rounded-[40px]

          ${
            darkMode
              ? "border-zinc-700 bg-zinc-900"
              : "border-zinc-300 bg-white"
          }
          `}>

            <div className="w-24 h-24 rounded-3xl bg-zinc-100 flex items-center justify-center mb-8">

              <Camera
                size={42}
                className="text-zinc-400"
              />

            </div>

            <h2 className="text-4xl font-bold mb-4">

              Nenhuma foto ainda

            </h2>

            <p className="text-zinc-500 text-xl mb-10">

              Seja o primeiro a publicar nesta categoria!

            </p>

            <button

              onClick={() =>
                setAbrirModal(true)
              }

              className="bg-white border px-8 py-4 rounded-full font-bold hover:scale-105 transition text-black flex items-center gap-3"
            >

              <Camera size={18} />

              Publicar foto

            </button>

          </div>

        ) : (

          // POSTS

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {postsFiltrados.map(
              (post, index) => (

                <div
                  key={index}

                  className={`rounded-[35px] overflow-hidden relative hover:scale-[1.02] transition shadow-sm

                  ${
                    darkMode
                      ? "bg-zinc-900"
                      : "bg-white"
                  }
                  `}
                >

                  {/* BOTÃO APAGAR */}

                  <button

                    onClick={() =>
                      apagarPost(index)
                    }

                    className="absolute top-4 right-4 bg-black/70 hover:bg-red-600 text-white w-10 h-10 rounded-full text-xl z-20 transition"
                  >

                    ×

                  </button>

                  {/* IMAGEM */}

                  <img
                    src={post.imagem}
                    alt=""
                    className="w-full h-[350px] object-cover"
                  />

                  {/* TEXTO */}

                  <div className="p-7">

                    <div className="flex items-center justify-between mb-5">

                      <p className="font-black text-xl">

                        {post.titulo}

                      </p>

                      <span className="bg-zinc-100 text-black px-4 py-2 rounded-full text-sm font-bold">

                        {post.categoria}

                      </span>

                    </div>

                    <p className="text-zinc-500 text-lg">

                      por @{post.nome}

                    </p>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </section>

      {/* ==========================================
          MODAL
      ========================================== */}

      {abrirModal && (

        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-6">

          <div className={`w-full max-w-2xl rounded-[40px] p-10 max-h-[90vh] overflow-auto

          ${
            darkMode
              ? "bg-zinc-950 text-white"
              : "bg-white text-black"
          }
          `}>

            {/* TOPO */}

            <div className="flex items-center justify-between mb-10">

              <div>

                <p className="uppercase tracking-[0.3em] text-sm text-zinc-500 mb-2">

                  nova publicação

                </p>

                <h2 className="text-3xl md:text-5xl font-black">

                  Publicar foto

                </h2>

              </div>

              <button

                onClick={() =>
                  setAbrirModal(false)
                }

                className="text-5xl leading-none"
              >

                ×

              </button>

            </div>

            {/* UPLOAD */}

            <label className={`h-[280px] border-2 border-dashed rounded-[35px] flex flex-col items-center justify-center cursor-pointer mb-10 transition

            ${
              darkMode
                ? "border-zinc-700 hover:bg-zinc-900"
                : "border-zinc-300 hover:bg-zinc-50"
            }
            `}>

              <Camera
                size={55}
                className="text-zinc-400 mb-5"
              />

              <p className="text-2xl font-bold">

                Clique para enviar sua foto

              </p>

              <p className="text-zinc-400 mt-3">

                JPG, PNG ou WEBP

              </p>

              {imagem && (

                <p className="mt-5 text-green-700 font-bold">

                  {imagem.name}

                </p>

              )}

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={pegarImagem}
              />

            </label>

            {/* INPUTS */}

            <div className="space-y-8">

              {/* TITULO */}

              <div>

                <p className="font-bold text-lg mb-4">

                  Título da foto

                </p>

                <input
                  type="text"

                  value={titulo}

                  onChange={(e) =>
                    setTitulo(
                      e.target.value
                    )
                  }

                  placeholder="Ex: Pôr do sol"

                  className="w-full h-16 border border-zinc-300 rounded-2xl px-6 text-lg text-black"
                />

              </div>

              {/* NOME */}

              <div>

                <p className="font-bold text-lg mb-4">

                  Seu nome

                </p>

                <input
                  type="text"

                  value={nome}

                  onChange={(e) =>
                    setNome(
                      e.target.value
                    )
                  }

                  placeholder="Como quer aparecer?"

                  className="w-full h-16 border border-zinc-300 rounded-2xl px-6 text-lg text-black"
                />

              </div>

              {/* CATEGORIA */}

              <div>

                <p className="font-bold text-lg mb-4">

                  Categoria

                </p>

                <select

                  value={categoriaNova}

                  onChange={(e) =>
                    setCategoriaNova(
                      e.target.value
                    )
                  }

                  className="w-full h-16 border border-zinc-300 rounded-2xl px-6 text-lg text-black"
                >

                  {categorias
                    .filter(
                      (cat) =>
                        cat !== "Todos"
                    )
                    .map((cat) => (

                      <option
                        key={cat}
                      >

                        {cat}

                      </option>

                    ))}

                </select>

              </div>

              {/* BOTÃO */}

              <button

                onClick={enviarFoto}

                className="w-full h-16 bg-black text-white rounded-2xl text-xl font-black hover:scale-[1.01] transition"
              >

                Publicar foto

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}