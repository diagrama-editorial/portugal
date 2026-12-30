const DESTINOS = [
['lisboa','Lisboa',38.7223,-9.1393,'A capital','Colinas, miradouros, bairros históricos e o Tejo: o primeiro e o último capítulo da viagem.'],
['evora','Évora',38.5714,-7.9097,'Alentejo','Ruas caiadas, praças e patrimônio romano no coração do Alentejo. Passeio a partir de Lisboa.'],
['porto','Porto',41.1579,-8.6291,'Norte','A Ribeira, as pontes sobre o Douro e a cidade que marca o início da viagem de carro.'],
['amarante','Amarante',41.2696,-8.0828,'Norte','Às margens do Tâmega, uma cidade de pontes, casario e tradição.'],
['guimaraes','Guimarães',41.4425,-8.2918,'Norte','Centro histórico, ruas de pedra e a memória da formação de Portugal.'],
['braga','Braga',41.5454,-8.4265,'Minho','Uma cidade de história religiosa, praças e arquitetura monumental.'],
['ponte-de-lima','Ponte de Lima',41.7672,-8.5839,'Minho','Uma vila às margens do Lima, com ponte histórica e paisagem tranquila.'],
['barcelos','Barcelos',41.5388,-8.6151,'Minho','Casario, artesanato e o imaginário popular do Galo de Barcelos.'],
['valega','Válega',40.8378,-8.5809,'Origens','O coração afetivo da viagem: encontros com os parentes, memórias da família e a igreja revestida de azulejos.'],
['ovar','Ovar',40.8597,-8.6257,'Litoral','A cidade dos azulejos, próxima de Válega, com ruas e fachadas cheias de cor.'],
['furadouro','Furadouro',40.8755,-8.6761,'Atlântico','Uma pausa junto ao mar, com areia, ar atlântico e tempo para estar juntos.'],
['aveiro','Aveiro',40.6443,-8.6455,'Encontros','Encontros familiares, canais, ria e uma cidade que merece ser vivida com calma.'],
['costa-nova','Costa Nova',40.6130,-8.7515,'Atlântico','Os palheiros de listras coloridas entre a ria e o oceano.'],
['coimbra','Coimbra',40.2033,-8.4103,'Centro','A cidade universitária às margens do Mondego, marcada por séculos de história.'],
['nazare','Nazaré',39.6017,-9.0700,'Atlântico','A praia, as vistas do Sítio e a tradição ligada ao mar.'],
['batalha','Batalha',39.6608,-8.8252,'Centro','O Mosteiro da Batalha, uma das grandes visitas monumentais do percurso.'],
['alcobaca','Alcobaça',39.5482,-8.9811,'Centro','O mosteiro e os túmulos de Pedro e Inês, parte da história que queremos conhecer.'],
['obidos','Óbidos',39.3606,-9.1571,'Centro','Um passeio pelas ruelas, muralhas e casas da vila medieval.'],
['sintra','Sintra',38.8029,-9.3817,'Regresso','Serra, palácios e paisagem romântica antes dos últimos dias na capital.']
].map(([id,nome,lat,lng,regiao,texto],i)=>({id,nome,lat,lng,regiao,texto,num:i+1,familia:['valega','aveiro'].includes(id)}));
const DIAS=[
{n:'01',titulo:'Chegada a Lisboa',texto:'Chegada e primeiras impressões da cidade, com tempo para acomodação e um passeio sem pressa.',dest:['lisboa'],noite:'Lisboa'},
{n:'02',titulo:'Évora e regresso a Lisboa',texto:'Conhecer Évora e seu centro histórico; retorno a Lisboa ao fim da visita.',dest:['evora'],noite:'Lisboa'},
{n:'03',titulo:'De Alfa Pendular até o Porto',texto:'Deslocamento de comboio de Lisboa ao Porto. Chegada à cidade do Douro.',dest:['porto'],noite:'Porto'},
{n:'04',titulo:'Porto · primeiro dia',texto:'Primeiro dia inteiro para explorar a cidade, suas ruas históricas e a Ribeira, com tempo para aproveitar a paisagem do Douro.',dest:['porto'],noite:'Porto'},
{n:'05',titulo:'Porto · segundo dia',texto:'Segundo dia inteiro para continuar conhecendo o Porto, seus bairros, monumentos e miradouros, sem pressa. O carro será retirado no Porto para a etapa seguinte.',dest:['porto'],noite:'Porto'},
{n:'06',titulo:'Amarante e Guimarães',texto:'Início do percurso de carro pelo Norte: passagem por Amarante e chegada a Guimarães.',dest:['amarante','guimaraes'],noite:'Guimarães'},
{n:'07',titulo:'Um dia em Braga',texto:'Dia dedicado a conhecer Braga com calma, seu centro histórico e patrimônio.',dest:['braga'],noite:'Braga'},
{n:'08',titulo:'Ponte de Lima e Barcelos',texto:'Saída de Braga para conhecer Ponte de Lima e Barcelos, com tempo para aproveitar as duas localidades.',dest:['ponte-de-lima','barcelos'],noite:'Barcelos'},
{n:'09–11',titulo:'Válega, Ovar e Furadouro',texto:'Três dias dedicados às nossas raízes, aos encontros e almoços em família. Visitas à casa do avô, à antiga escola, ao cemitério, ao Museu Escolar Oliveira Lopes e à Igreja Matriz de Válega; passagens por Ovar e Furadouro, sem distribuir as atividades rigidamente por dia.',dest:['valega','ovar','furadouro'],noite:'Válega · 3 noites',tipo:'family'},
{n:'12–13',titulo:'Aveiro e Costa Nova',texto:'Dois dias de convivência e encontros com os familiares em Aveiro, com passeio pelos canais e passagem pela Costa Nova.',dest:['aveiro','costa-nova'],noite:'Aveiro · 2 noites',tipo:'family'},
{n:'14',titulo:'Um dia em Coimbra',texto:'Saída de Aveiro pela manhã para conhecer Coimbra, com tempo dedicado à cidade universitária e pernoite em Coimbra.',dest:['coimbra'],noite:'Coimbra'},
{n:'15',titulo:'Nazaré e Mosteiro da Batalha',texto:'Saída de Coimbra pela manhã, visita a Nazaré e ao Mosteiro da Batalha. Pernoite em Batalha.',dest:['nazare','batalha'],noite:'Batalha'},
{n:'16',titulo:'Alcobaça e Óbidos',texto:'Saída de Batalha pela manhã para o Mosteiro de Alcobaça, com os túmulos de Pedro e Inês, e passeio pela vila medieval de Óbidos, onde pernoitamos.',dest:['alcobaca','obidos'],noite:'Óbidos'},
{n:'17',titulo:'Sintra e regresso a Lisboa',texto:'Saída de Óbidos para visitar Sintra e retorno a Lisboa, onde será devolvido o carro.',dest:['sintra','lisboa'],noite:'Lisboa'},
{n:'18–20',titulo:'Três dias inteiros em Lisboa',texto:'Últimos dias para aproveitar a capital com calma, revisitar lugares queridos e fazer novas descobertas.',dest:['lisboa'],noite:'Lisboa'},
{n:'21',titulo:'Regresso',texto:'Fim do roteiro de 21 dias e retorno ao Brasil.',dest:[],noite:''}
];
const PERNOITES=[['Lisboa (início)',2],['Porto',3],['Guimarães',1],['Braga',1],['Barcelos',1],['Válega',3],['Aveiro',2],['Coimbra',1],['Batalha',1],['Óbidos',1],['Lisboa (final)',4]];
const NOTA_ROTEIRO='21 dias e 20 pernoites planejados, com dois dias inteiros no Porto e um dia exclusivo para Braga.';

const FOTOS = {
  "aveiro": {
    "title": "Ilha Dos Puxadoiros (47261194681) (cropped).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ilha_Dos_Puxadoiros_(47261194681)_(cropped).jpg",
    "author": "Michael Gaylard from Horsham, UK",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "file": "assets/photos/aveiro.jpg"
  },
  "barcelos": {
    "title": "Spacerkiem po Barcelos (36613647401).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Spacerkiem_po_Barcelos_(36613647401).jpg",
    "author": "ZSPNrdwa Krosno from Krosno, Polska",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "file": "assets/photos/barcelos.jpg"
  },
  "braga": {
    "title": "Edifício do Banco de Portugal em Braga 18.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_do_Banco_de_Portugal_em_Braga_18.jpg",
    "author": "Kent Wang",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "file": "assets/photos/braga.jpg"
  },
  "coimbra": {
    "title": "Coimbra e o rio Mondego (6167200429) (cropped).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Coimbra_e_o_rio_Mondego_(6167200429)_(cropped).jpg",
    "author": "Leandro Neumann Ciuffo",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "file": "assets/photos/coimbra.jpg"
  },
  "costa-nova": {
    "title": "011293 - Costa Nova do Prado (21171782496).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:011293_-_Costa_Nova_do_Prado_(21171782496).jpg",
    "author": "M.Peinado from Alcalá de Henares, España",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "file": "assets/photos/costa-nova.jpg"
  },
  "guimaraes": {
    "title": "Guimaraes Portugal Paço-dos-Duques-de-Bragança-02 (cropped).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Guimaraes_Portugal_Pa%C3%A7o-dos-Duques-de-Bragan%C3%A7a-02_(cropped).jpg",
    "author": "CEphoto, Uwe Aranas",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "file": "assets/photos/guimaraes.jpg"
  },
  "lisboa": {
    "title": "Lisbon (36831596786) (cropped).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lisbon_(36831596786)_(cropped).jpg",
    "author": "Deensel",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "file": "assets/photos/lisboa.jpg"
  },
  "batalha": {
    "title": "Batalha September 2021-53.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Batalha_September_2021-53.jpg",
    "author": "Alvesgaspar",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "file": "assets/photos/batalha.jpg"
  },
  "alcobaca": {
    "title": "Alcobaça October 2021-1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Alcoba%C3%A7a_October_2021-1.jpg",
    "author": "Alvesgaspar",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "file": "assets/photos/alcobaca.jpg"
  },
  "nazare": {
    "title": "La grande plage de Nazaré - panoramio (20).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:La_grande_plage_de_Nazar%C3%A9_-_panoramio_(20).jpg",
    "author": "Mister No",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "file": "assets/photos/nazare.jpg"
  },
  "ovar": {
    "title": "Câmara Municipal de Ovar (Portugal) (2156218662).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:C%C3%A2mara_Municipal_de_Ovar_(Portugal)_(2156218662).jpg",
    "author": "Vitor Oliveira from Torres Vedras, PORTUGAL",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "file": "assets/photos/ovar.jpg"
  },
  "ponte-de-lima": {
    "title": "Ponte.de.lima.20.01.2023.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ponte.de.lima.20.01.2023.jpg",
    "author": "Bextrel",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "file": "assets/photos/ponte-de-lima.jpg"
  },
  "porto": {
    "title": "Puente Don Luis I, Oporto, Portugal, 2012-05-09, DD 13.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Puente_Don_Luis_I,_Oporto,_Portugal,_2012-05-09,_DD_13.JPG",
    "author": "Diego Delso",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "file": "assets/photos/porto.jpg"
  },
  "sintra": {
    "title": "Sintra - Palacio da Pena (20332995770) (cropped2).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sintra_-_Palacio_da_Pena_(20332995770)_(cropped2).jpg",
    "author": "Singa Hitam",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "file": "assets/photos/sintra.jpg"
  },
  "valega": {
    "title": "Igreja de Valega.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Igreja_de_Valega.jpg",
    "author": "PauloGarciaMartins",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "file": "assets/photos/valega.jpg"
  },
  "evora": {
    "title": "Templo Romano de Évora from the northwest 80.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Templo_Romano_de_%C3%89vora_from_the_northwest_80.jpg",
    "author": "Kent Wang",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "file": "assets/photos/evora.jpg"
  },
  "obidos": {
    "title": "Óbidos view592.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%C3%93bidos_view592.jpg",
    "author": "Lacobrigo",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "file": "assets/photos/obidos.jpg"
  },
  "amarante": {
    "title": "Amarante-Ponte sobre o Tâmega (1).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Amarante-Ponte_sobre_o_T%C3%A2mega_(1).jpg",
    "author": "António Amen",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "file": "assets/photos/amarante.jpg"
  },
  "furadouro": {
    "title": "Furadouro - Portugal (2310252488).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Furadouro_-_Portugal_(2310252488).jpg",
    "author": "Vitor Oliveira from Torres Vedras, PORTUGAL",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "file": "assets/photos/furadouro.jpg"
  }
};
