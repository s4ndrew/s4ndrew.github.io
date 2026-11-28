const habilidades = [
    {
        img:"assets/java.svg",
        titulo:"JAVA",
        subtitulo:"Lenguaje principal"
    },
    {
        img:"assets/spring.svg",
        titulo:"SPRING BOOT",
        subtitulo:"APIs REST"
    },
    {
        img:"assets/postgresql.svg",
        titulo:"POSTGRESQL",
        subtitulo:"Bases de datos"
    },
    {
        img:"assets/html.svg",
        titulo:"HTML",
        subtitulo:"Estrutura web",
    },
    {
        img:"assets/css.svg",
        titulo:"CSS",
        subtitulo:"Diseño y estilos",
    },
    ]

const herramientas = [
    {
        img:"assets/github_light.svg",
        titulo:"GITHUB",
        subtitulo:"Lenguaje principal"
    },
    {
        img:"assets/postman.svg",
        titulo:"POSTMAN",
        subtitulo:"Pruebas de APIs"
    },
    {
        img:"assets/intellij.svg",
        titulo:"INTELLIJ IDE",
        subtitulo:"IDE Principal Java"
    }
    ,
    {
        img:"assets/webStrom.svg",
        titulo:"WEBSTROM",
        subtitulo:"IDE Frontend"
    },
    {
        img:"assets/webStrom.svg",
        titulo:"WEBSTROM",
        subtitulo:"IDE Frontend"
    }
]

function cards(lista,selector) {
    const contenedor = document.querySelector(selector);
    let card =""
    for (const item of lista) {
        card +=`
                <div class="col">
                <div class="card p-4">
                    <div class="pt-4">
                        <img src="${item.img}" alt="" style="height: 70px;" class="card-img-top">
                    </div>
                    <div class="card-body skill">
                        <h6 class="text-center">${item.titulo}</h6>
                        <p class="text-center">${item.subtitulo}</p>
                    </div>
                </div>
            </div>
    `
    }
    contenedor.innerHTML = card;
}

cards(habilidades,"#habilidades__contendor--card");
cards(herramientas,"#herramientas__contendor--card");