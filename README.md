<div align="center">

<img src="readme/capa.svg" alt="Anderson Silva: 2.457 dias com o cinturão do UFC, o reinado mais longo da história" width="100%">

<br>

<img src="readme/selos.svg" alt="Selos: Página de fã, não oficial; O relógio como fio; PT e EN; 54 lutas, uma por uma; Sem build; Do celular ao desktop" width="100%">

<br>

<a href="https://gabriell230g.github.io/anderson-silva/"><img src="readme/botao-site.svg" alt="Abrir o site" height="44"></a>&nbsp;
<a href="https://gabriell230g.github.io/anderson-silva/lutas.html"><img src="readme/botao-lutas.svg" alt="Todas as lutas" height="44"></a>

</div>

<br>

> [!NOTE]
> **Página conceito de fã, não oficial.** Feita como estudo de design, texto e front-end, sem ligação com o Anderson Silva ou com o UFC. Os dados vão até 29/11/2026, com as fontes de cada luta na página de lutas.

## O único adversário que nunca parou

Anderson Silva ficou **2.457 dias** com o cinturão dos médios do UFC, o reinado mais longo da história da organização. Venceu quase todo mundo dentro do octógono. O que ele nunca conseguiu parar foi o relógio.

Por isso o site inteiro conta o tempo. No topo, um contador mostra em que dia do reinado você está enquanto rola a página. A estreia é um relógio de round que corre até 0:49. O cinturão tem 10 placas, uma para cada defesa. A virada contra o Sonnen acontece faltando 1:50. E no boxe, cada carta mostra a idade com que ele subiu no ringue, dos 46 aos 50 anos.

## 49 segundos

<div align="center">

<img src="readme/estreia.svg" alt="A estreia no UFC durou 49 segundos: Silva x Leben, 28/06/2006" width="100%">

</div>

## 2.457 dias

<div align="center">

<img src="readme/reinado.svg" alt="O cinturão com 10 placas e a linha dos 2.457 dias, defesa por defesa" width="100%">

</div>

## Faltava 1:50

<div align="center">

<img src="readme/sonnen.svg" alt="O 5º round contra Chael Sonnen: virou com 1:50 no relógio" width="100%">

</div>

## Por dentro do site

<div align="center">

<img src="readme/telas.svg" alt="As telas do site, no computador e no celular" width="100%">

</div>

## Os detalhes

<div align="center">

<img src="readme/detalhes.svg" alt="Os detalhes do site: contador no topo, folhas de calendário, 21 lutas em barras, relógio da estreia, cinturão de 10 placas, os 5 rounds com Sonnen, cartas do boxe, todas as lutas e duas línguas" width="100%">

</div>

## A identidade

<div align="center">

<img src="readme/identidade.svg" alt="Paleta e fontes do site" width="100%">

</div>

## Feito para dois públicos

O site serve a quem é fã e a quem quer contratar. Para o fã, a história vai da infância em Curitiba ao boxe aos 50 anos, sem pular a queda: a derrota para o Weidman, a perna quebrada e os dois casos de doping estão lá, com as datas e as punições. Para marcas, eventos e imprensa, o fim da página tem uma ficha com o que é fato e com data: alcance, títulos, Hall da Fama, a série do Paramount+ e os negócios dele.

## Como funciona por dentro

| Parte | O quê |
|---|---|
| **Páginas** | `index.html` com a história em 12 capítulos, `lutas.html` com as 54 lutas e `404.html`, tudo também em inglês na pasta `en/` |
| **Estilo** | CSS puro, com variáveis e `clamp()`, e uma versão minificada para publicar |
| **Movimento** | JavaScript puro: os relógios correm com a rolagem e o contador do topo acompanha a leitura |
| **Busca e compartilhamento** | `sitemap.xml`, `robots.txt` e imagem de compartilhamento em PT e EN |
| **Fotos** | Em `webp`, cada uma em quatro tamanhos, para o celular baixar só o que precisa |
| **Fontes** | Big Shoulders Display, Instrument Sans e JetBrains Mono, em `fonts/` |

## Rodar no seu computador

```bash
git clone https://github.com/Gabriell230G/anderson-silva.git
cd anderson-silva
python3 -m http.server 8080   # e abra http://localhost:8080
```

> [!TIP]
> A versão em inglês fica em `/en/`. O seletor de idioma no topo troca entre as duas.

```text
anderson-silva/
├── index.html     a história em 12 capítulos
├── lutas.html     as 46 lutas de MMA e as 8 de boxe
├── 404.html       página não encontrada
├── en/            o site inteiro em inglês
├── README.md      este arquivo
├── css/           o sistema visual, com versão minificada
├── fonts/         Big Shoulders Display, Instrument Sans e JetBrains Mono
├── img/           as fotos, em quatro tamanhos cada
├── js/            relógios, contador, cinturão, cartas e a página de lutas
└── readme/        os cartões animados deste README
```

## Fontes e licenças

| O quê | De onde |
|---|---|
| **Lutas e números** | UFC.com, Sherdog, ESPN, Wikipedia e imprensa, com a fonte de cada luta em `lutas.html` |
| **Seguidores** | Social Blade, lido em 29/11/2026 |
| **Fotos** | Usadas como referência neste estudo de fã. Pertencem aos seus autores |
| **Fontes** | Big Shoulders Display, Instrument Sans e JetBrains Mono, licença SIL Open Font |

Página conceito sem fins comerciais. Se alguém citado aqui quiser alguma mudança, é só pedir.

## Quem faz

<div align="center">

<a href="https://www.linkedin.com/in/gabrielvasconcellosgomes"><img src="readme/botao-linkedin.svg" alt="LinkedIn de Gabriel Vasconcellos Gomes" height="44"></a>

<br><br>

<img src="readme/rodape.svg" alt="O relógio ainda não parou. Anderson Silva, por Gabriel Vasconcellos Gomes" width="100%">

</div>
