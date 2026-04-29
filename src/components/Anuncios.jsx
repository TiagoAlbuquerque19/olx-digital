import { Link } from "react-router-dom";

export default function Anuncios() {
  const team = [
    {
      id: 1,
      photo:
        "https://d30u9wim1barf6.cloudfront.net/Custom/Content/Products/99/65/996566_notebook-dell-g15-5515-15-6-fhd-amd-ryzen-5-5600h-512gb-ssd-8gb-rtx-3050-4gb-win11-home-cinza-us_m1_637799946655130895.webp",
      title: "Notebook Gamer Dell G15",
      price: 6000,
      description:
        "Vendo notebook em excelentes condições de uso! Para vender hoje! ",
      local: "Fortaleza-CE",
      createdAt: "28/08/2026",
      slug: "notebook-gamer-dell-g15",
    },
    {
      id: 2,
      photo: "https://m.media-amazon.com/images/I/61uhtaeC85L.jpg",
      title: "Mouse Gamer Pro M5 4800 DPI Preto Fortrek",
      price: 200.0,
      description: "Mouse logitech para venda, melhor não existe.",
      local: "Fortaleza, CE",
      createdAt: "20/04/2026",
      slug: "mouse-gamer-pro-m5-4800-dpi-preto-fortrek",
    },
    {
      id: 3,
      photo:
        "https://www.lg.com/content/dam/channel/wcms/br/images/monitores/24ml600m-b_awzm_essp_br_c/gallery/1100-x-730-01v-2.jpg",
      title: "Monitor LG GAMER 24 polegadas",
      price: 1800.0,
      description: "Vendo monitor 120hz gamer, marca LG",
      local: "Fortaleza, CE",
      createdAt: "22/04/2026",
      slug: "monitor-lg-gamer-24-polegadas",
    },
    {
      id: 4,
      photo: "https://m.media-amazon.com/images/I/51nhfUHjZJL._AC_SX679_.jpg",
      title: "Cadeira de escritório presidente",
      price: 3000.0,
      description:
        "Vendo cadeira de presidente para escritório, muito confortável",
      local: "Fortaleza, CE",
      createdAt: "26/04/2026",
      slug: "cadeira-de-escritorio-presidente",
    },
  ];

  return (
    <section className="py-14">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="max-w-xl">
          <h3 className="text-gray-800 text-3xl font-semibold sm:text-4xl">
            Anúncios dos nossos usuários
          </h3>
          <p className="text-gray-600 mt-3">
            Encontre o que deseja comprar e entre em contato com os anunciantes.
          </p>
        </div>
        <div className="mt-12">
          <ul className="grid gap-8 lg:grid-cols-2">
            {team.map((item, idx) => (
              <Link to={`${item.slug}-${item.id}`}>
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
              </Link>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
