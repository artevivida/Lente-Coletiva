import React, { useState, useEffect } from "react";
import {
  Camera,
  Sun,
  Moon,
  Trash2,
  Heart,
  MessageCircle,
} from "lucide-react";

export default function App() {

  /* =========================
     MODO ESCURO
  ========================= */

  const [dark, setDark] =
    useState(false);

  /* =========================
     CATEGORIAS
  ========================= */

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

  /* =========================
     ESTADOS
  ========================= */

  const [categoria, setCategoria] =
    useState("Todos");

  const [posts, setPosts] =
    useState([]);

  const [abrirModal, setAbrirModal] =
    useState(false);

  const [imagem, setImagem] =
    useState(null);

  const [titulo, setTitulo] =
    useState("");

  const [nome, setNome] =
    useState("");

  const [categoriaNova, setCategoriaNova] =
    useState("Natureza");

  /* =========================
     SALVAR POSTS
  ========================= */

  useEffect(() => {

    const salvos =
      localStorage.getItem(
        "posts-lente"
      );

    if (salvos) {
      setPosts(JSON.parse(salvos));
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "posts-lente",
      JSON.stringify(posts)
    );

  }, [posts]);

  /* =========================
     PUBLICAR FOTO
  ========================= */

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

      id: Date.now(),

      imagem:
        URL.createObjectURL(
          imagem
        ),

      titulo,

      nome,

      categoria:
        categoriaNova,

      likes: 0,
    };

    setPosts([
      nova,
      ...posts,
    ]);

    setAbrirModal(false);

    setImagem(null);

    setTitulo("");

    setNome("");
  }

  /* =========================
     APAGAR POST
  ========================= */

  function apagarPost(id) {

    const confirmar =
      confirm(
        "Deseja apagar esta postagem?"
      );

    if (!confirmar) return;

    const novosPosts =
      posts.filter(
        (post) =>
          post.id !== id
      );

    setPosts(novosPosts);
  }

  /* =========================
     CURTIR POST
  ========================= */

  function curtirPost(id) {

    const novosPosts =
      posts.map((post) => {

        if (post.id === id) {

          return {
            ...post,
            likes:
              post.likes + 1,
          };
        }

        return post;
      });

    setPosts(novosPosts);
  }

  /* =========================
     FILTRO
  ========================= */

  const postsFiltrados =
    categoria === "Todos"
      ? posts
      : posts.filter(
          (post) =>
            post.categoria ===
            categoria
        );

  return (

    <div
      className={`min-h-screen transition

      ${
        dark
          ? "bg-black text-white"
          : "bg-[#f5f5f5] text-black"
      }
      `}
    >

      {/* =========================
         NAVBAR
      ========================= */}

      <header
        className={`w-full px-6 py-4 flex items-center justify-between sticky top-0 z-40 border-b

        ${
          dark
            ? "bg-zinc-950 border-zinc-800"
            : "bg-white border-zinc-200"
        }
        `}
      >

        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center">

            <Camera size={22} />

          </div>

          <div>

            <h1 className="text-3xl font-black">

              Lente Coletiva

            </h1>

            <p
              className={`italic text-sm

              ${
                dark
                  ? "text-zinc-400"
                  : "text-zinc-500"
              }
              `}
            >

              revista colaborativa

            </p>

          </div>

        </div>

        <div className="flex items-center gap-4">

          {/* BOTÃO DARK MODE */}

          <button

            onClick={() =>
              setDark(!dark)
            }

            className={`w-12 h-12 rounded-full border flex items-center justify-center

            ${
              dark
                ? "bg-zinc-900 border-zinc-700"
                : "bg-white"
            }
            `}
          >

            {dark ? (
              <Moon size={20} />
            ) : (
              <Sun size={20} />
            )}

          </button>

          {/* BOTÃO PUBLICAR */}

          <button

            onClick={() =>
              setAbrirModal(true)
            }

            className="bg-black hover:scale-105 transition text-white px-8 py-4 rounded-full font-bold flex items-center gap-3"
          >

            <Camera size={18} />

            Publicar foto

          </button>

        </div>

      </header>

      {/* =========================
         HERO
      ========================= */}

      <section className="relative overflow-hidden">

        <div className="relative max-w-6xl mx-auto px-6 py-28 text-center">

          <p className="uppercase tracking-[0.4em] text-sm mb-6">

            revista colaborativa

          </p>

          <h1 className="text-7xl font-black mb-6">

            Lente{" "}

            <span className="font-light italic">

              Coletiva

            </span>

          </h1>

          <p
            className={`text-3xl max-w-4xl mx-auto leading-relaxed

            ${
              dark
                ? "text-zinc-400"
                : "text-zinc-600"
            }
            `}
          >

            Um espaço aberto para todos compartilharem seus olhares.

          </p>

          <button

            onClick={() =>
              setAbrirModal(true)
            }

            className="mt-14 bg-black text-white px-12 py-5 rounded-full text-2xl font-bold hover:scale-105 transition flex items-center gap-4 mx-auto"
          >

            <Camera size={24} />

            Publicar minha foto

          </button>

          <p
            className={`mt-8

            ${
              dark
                ? "text-zinc-400"
                : "text-zinc-500"
            }
            `}
          >

            {posts.length} fotos publicadas

          </p>

        </div>

      </section>

      {/* =========================
         CATEGORIAS
      ========================= */}

      <div
        className={`sticky top-[88px] z-30 px-6 py-5 border-y

        ${
          dark
            ? "bg-black border-zinc-800"
            : "bg-[#f5f5f5]"
        }
        `}
      >

        <div className="flex gap-4 overflow-auto">

          {categorias.map((cat) => (

            <button
              key={cat}

              onClick={() =>
                setCategoria(cat)
              }

              className={`px-8 py-4 rounded-full font-bold whitespace-nowrap transition

              ${
                categoria === cat

                ? "bg-black text-white"

                : dark

                ? "bg-zinc-900 text-zinc-300"

                : "bg-zinc-200 text-zinc-700"
              }
              `}
            >

              {cat}

            </button>

          ))}

        </div>

      </div>

      {/* =========================
         POSTS
      ========================= */}

      <section className="max-w-7xl mx-auto p-6">

        {postsFiltrados.length === 0 ? (

          <div
            className={`h-[500px] flex flex-col items-center justify-center text-center border-2 border-dashed rounded-[40px]

            ${
              dark
                ? "border-zinc-700 bg-zinc-950"
                : "border-zinc-300 bg-white"
            }
            `}
          >

            <div className="w-24 h-24 rounded-3xl bg-zinc-100 flex items-center justify-center mb-8">

              <Camera
                size={42}
                className="text-zinc-400"
              />

            </div>

            <h2 className="text-4xl font-bold mb-4">

              Nenhuma foto ainda

            </h2>

            <button

              onClick={() =>
                setAbrirModal(true)
              }

              className="bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition flex items-center gap-3"
            >

              <Camera size={18} />

              Publicar foto

            </button>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {postsFiltrados.map(
              (post) => (

                <div
                  key={post.id}

                  className={`rounded-[35px] overflow-hidden shadow-sm hover:scale-[1.02] transition

                  ${
                    dark
                      ? "bg-zinc-950"
                      : "bg-white"
                  }
                  `}
                >

                  <img
                    src={post.imagem}
                    alt=""
                    className="w-full h-[350px] object-cover"
                  />

                  <div className="p-7">

                    <div className="flex items-center justify-between mb-5">

                      <p className="font-black text-xl">

                        {post.titulo}

                      </p>

                      <span
                        className={`px-4 py-2 rounded-full text-sm font-bold

                        ${
                          dark
                            ? "bg-zinc-800"
                            : "bg-zinc-100"
                        }
                        `}
                      >

                        {post.categoria}

                      </span>

                    </div>

                    <p
                      className={`text-lg mb-6

                      ${
                        dark
                          ? "text-zinc-400"
                          : "text-zinc-500"
                      }
                      `}
                    >

                      por @{post.nome}

                    </p>

                    {/* AÇÕES */}

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-5">

                        <button

                          onClick={() =>
                            curtirPost(post.id)
                          }

                          className="flex items-center gap-2 hover:scale-110 transition"
                        >

                          <Heart size={22} />

                          <span>

                            {post.likes}

                          </span>

                        </button>

                        <button className="hover:scale-110 transition">

                          <MessageCircle size={22} />

                        </button>

                      </div>

                      <button

                        onClick={() =>
                          apagarPost(post.id)
                        }

                        className="text-red-500 hover:scale-110 transition"
                      >

                        <Trash2 size={22} />

                      </button>

                    </div>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </section>

      {/* =========================
         MODAL
      ========================= */}

      {abrirModal && (

        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-6">

          <div
            className={`w-full max-w-2xl rounded-[40px] p-10 max-h-[90vh] overflow-auto

            ${
              dark
                ? "bg-zinc-950"
                : "bg-white"
            }
            `}
          >

            <div className="flex items-center justify-between mb-10">

              <div>

                <p className="uppercase tracking-[0.3em] text-sm text-zinc-500 mb-2">

                  nova publicação

                </p>

                <h2 className="text-5xl font-black">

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

            <label className="h-[280px] border-2 border-dashed border-zinc-300 rounded-[35px] flex flex-col items-center justify-center cursor-pointer mb-10 hover:bg-zinc-50 transition">

              <Camera
                size={55}
                className="text-zinc-400 mb-5"
              />

              <p className="text-2xl font-bold text-zinc-700">

                Clique para enviar sua foto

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

                onChange={(e) =>
                  setImagem(
                    e.target.files[0]
                  )
                }
              />

            </label>

            {/* INPUTS */}

            <div className="space-y-8">

              <input
                type="text"

                value={titulo}

                onChange={(e) =>
                  setTitulo(
                    e.target.value
                  )
                }

                placeholder="Título"

                className="w-full h-16 border border-zinc-300 rounded-2xl px-6 text-lg bg-transparent"
              />

              <input
                type="text"

                value={nome}

                onChange={(e) =>
                  setNome(
                    e.target.value
                  )
                }

                placeholder="Seu nome"

                className="w-full h-16 border border-zinc-300 rounded-2xl px-6 text-lg bg-transparent"
              />

              <select

                value={categoriaNova}

                onChange={(e) =>
                  setCategoriaNova(
                    e.target.value
                  )
                }

                className="w-full h-16 border border-zinc-300 rounded-2xl px-6 text-lg bg-transparent"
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