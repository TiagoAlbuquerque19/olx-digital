export default function MeusAnuncios() {
  const team = [
    {
      photo:
        "https://d30u9wim1barf6.cloudfront.net/Custom/Content/Products/99/65/996566_notebook-dell-g15-5515-15-6-fhd-amd-ryzen-5-5600h-512gb-ssd-8gb-rtx-3050-4gb-win11-home-cinza-us_m1_637799946655130895.webp",
      title: "Notebook Gamer Dell G15",
      price: 6000,
      description:
        "Vendo notebook em excelentes condições de uso! Para vender hoje! ",
      local: "Fortaleza-CE",
      createdAt: "28/08/2026",
    },
    {
      photo: "https://m.media-amazon.com/images/I/61uhtaeC85L.jpg",
      title: "Mouse Gamer Pro M5 4800 DPI Preto Fortrek",
      price: 200.0,
      description: "Mouse logitech para venda, melhor não existe.",
      local: "Fortaleza, CE",
      createdAt: "20/04/2026",
    },
    {
      photo:
        "https://www.lg.com/content/dam/channel/wcms/br/images/monitores/24ml600m-b_awzm_essp_br_c/gallery/1100-x-730-01v-2.jpg",
      title: "Monitor LG GAMER 24 polegadas",
      price: 1800.0,
      description: "Vendo monitor 120hz gamer, marca LG",
      local: "Fortaleza, CE",
      createdAt: "22/04/2026",
    },
    {
      photo: "https://m.media-amazon.com/images/I/51nhfUHjZJL._AC_SX679_.jpg",
      title: "Cadeira de escritório presidente",
      price: 3000.0,
      description:
        "Vendo cadeira de presidente para escritório, muito confortável",
      local: "Fortaleza, CE",
      createdAt: "26/04/2026",
    },
  ];

  return (
    <section className="py-14">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="max-w-xl">
          <h3 className="text-gray-800 text-3xl font-semibold sm:text-4xl">
            Meus anúncios
          </h3>
          <p className="text-gray-600 mt-3">
            Aqui você encontra os seus anúncios publicados
          </p>
        </div>
        <div className="mt-12">
          <ul className="grid gap-8 lg:grid-cols-2">
            {team.map((item, idx) => (
              <li key={idx} className="gap-8 sm:flex">
                <div className="w-full h-60">
                  <img
                    src={item.photo}
                    className="w-full h-full object-contain object-center shadow-md rounded-xl"
                    alt=""
                  />
                </div>
                <div className="mt-4 sm:mt-0">
                  <h4 className="text-lg text-gray-700 font-semibold">
                    {item.title}
                  </h4>
                  <p className="text-indigo-600">
                    {" "}
                    {item.createdAt} - {item.local}
                  </p>
                  <p className="text-gray-600 mt-2">{item.description}</p>
                  <div className="mt-3 flex gap-4 text-gray-400">
                    <p className="text-2xl font-bold text-violet-600">
                      R$ {item.price}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// QUAL A DIFERENÇA ENTRE HHTPS:// , DOMÍNIO, PARAMS, ROTA, QUERY PARAMS?

//HTTPS:// - Protocolo de comunicação
//DOMÍNIO - O nome do site
//PARAMS - Parâmetros de rota, usados para identificar recursos específicos, por exemplo: /users/:id
//ROTA - O caminho que leva a uma página ou recurso específico dentro do site, por exemplo: /home, /about
//QUERY PARAMS - Parâmetros de consulta, usados para filtrar ou modificar a resposta, por exemplo: ?search=term&sort=asc

//EXEMPLO DE URL: https://www.example.com/products/123?search=term&sort=asc
//HTTPS:// - Protocolo de comunicação
//www.example.com - Domínio
//products/123 - Rota (com params "123" - id do produto)
//?search=term&sort=asc - Query params para filtrar e ordenar os resultados
