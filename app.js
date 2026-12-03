/* ED Master Supreme - PWA offline-first
   Banco transcrito do simulado C MASTER_SUPREME_100.c.
   Questao e alternativa correta permanecem vinculadas pelo campo `correct`.
*/
'use strict';

const QUESTION_BANK = [{"area":0,"question":"Em Computacao, o que melhor caracteriza um algoritmo?","options":["Uma sequencia finita e ordenada de passos para resolver um problema","Um equipamento fisico que executa instrucoes","Uma linguagem de programacao especifica","Um conjunto de dados sem operacoes"],"correct":0,"explanation":"Um algoritmo descreve passos precisos e finitos para resolver uma tarefa ou problema.","id":1},{"area":0,"question":"A palavra algoritmo tem origem historica associada ao nome de qual matematico?","options":["Alan Turing","Al-Khwarizmi","Euclides de Alexandria","Ada Lovelace"],"correct":1,"explanation":"O termo algoritmo esta historicamente associado a Al-Khwarizmi, matematico persa cujo nome foi latinizado na tradicao medieval.","id":2},{"area":0,"question":"Qual afirmacao diferencia corretamente algoritmo e programa?","options":["Algoritmo e sempre escrito em C; programa e sempre escrito em Java","Algoritmo e abstrato e descreve a logica; programa e uma implementacao em linguagem de programacao","Programa e independente de linguagem; algoritmo depende de compilador","Os dois conceitos sao sinonimos em qualquer contexto"],"correct":1,"explanation":"O algoritmo expressa a solucao em termos logicos; o programa concretiza essa solucao em uma linguagem executavel.","id":3},{"area":0,"question":"O algoritmo de Euclides estudado no Volume 1 e utilizado para calcular:","options":["O menor caminho em um grafo","A ordenacao crescente de um vetor","O maximo divisor comum (MDC) de dois inteiros","A altura de uma arvore binaria"],"correct":2,"explanation":"O algoritmo de Euclides calcula o MDC por meio de divisoes sucessivas e restos.","id":4},{"area":0,"question":"Na linguagem didatica Portucal, estudada no material, qual e a finalidade principal?","options":["Representar algoritmos de forma simples, sem exigir uma linguagem de programacao real","Substituir o sistema operacional do computador","Compilar diretamente programas para microcontroladores","Criar somente paginas para a Internet"],"correct":0,"explanation":"Portucal e uma linguagem didatica/pseudocodigo usada para concentrar a atencao na logica dos algoritmos.","id":5},{"area":0,"question":"Por que um algoritmo pode ser descrito sem depender de um computador especifico?","options":["Porque algoritmos nao possuem passos definidos","Porque a ideia do algoritmo e abstrata e pode ser implementada em diferentes maquinas e linguagens","Porque todo algoritmo executa automaticamente sem programa","Porque algoritmos utilizam apenas numeros inteiros"],"correct":1,"explanation":"O algoritmo descreve a solucao de forma abstrata; sua implementacao pode variar conforme a linguagem e a maquina.","id":6},{"area":0,"question":"Qual caracteristica e desejavel para que um algoritmo seja considerado bem especificado?","options":["Instrucoes ambiguas que permitam varias interpretacoes","Passos claros, ordenados e suficientemente precisos","Ausencia de condicao de encerramento","Dependencia de uma unica pessoa para ser executado"],"correct":1,"explanation":"A precisao dos passos reduz ambiguidades e permite compreender e executar o procedimento de maneira consistente.","id":7},{"area":0,"question":"No desenvolvimento de uma solucao computacional, qual deve ser a preocupacao inicial antes da codificacao?","options":["Escolher a cor da interface","Compreender o problema e estruturar logicamente uma solucao","Digitar o maior numero possivel de linhas de codigo","Selecionar o compilador sem analisar a tarefa"],"correct":1,"explanation":"A compreensao do problema e a elaboracao da logica antecedem a implementacao em uma linguagem.","id":8},{"area":0,"question":"O estudo historico apresentado no Volume 1 mostra que a ideia de algoritmos:","options":["Surgiu somente depois da criacao dos computadores pessoais","Esta ligada a procedimentos de calculo muito anteriores aos computadores modernos","Foi criada exclusivamente para redes sociais","Nao possui relacao com a Matematica"],"correct":1,"explanation":"Procedimentos algoritmicos ja eram utilizados na Antiguidade; sua formalizacao foi fundamental para a Computacao moderna.","id":9},{"area":1,"question":"O que caracteriza uma funcao recursiva?","options":["Uma funcao que chama a si mesma, direta ou indiretamente","Uma funcao que nunca recebe parametros","Uma funcao que so pode manipular matrizes","Uma funcao que executa exatamente uma instrucao"],"correct":0,"explanation":"Na recursividade, a funcao resolve partes do problema chamando novamente a si mesma.","id":10},{"area":1,"question":"Qual elemento define a condicao de parada de um algoritmo recursivo?","options":["Uma variavel global","O caso-base","Um ponteiro para NULL em qualquer situacao","Uma instrucao de impressao"],"correct":1,"explanation":"O caso-base e a situacao simples em que a funcao retorna sem realizar outra chamada recursiva.","id":11},{"area":1,"question":"O que pode acontecer quando uma funcao recursiva nao possui um caso-base alcancavel?","options":["A funcao sempre termina na primeira chamada","As chamadas podem continuar ate ocorrer esgotamento da pilha de execucao","O compilador transforma a funcao em vetor","A memoria dinamica e liberada automaticamente"],"correct":1,"explanation":"Sem uma condicao de parada adequada, as chamadas podem se acumular e provocar estouro da pilha.","id":12},{"area":1,"question":"Qual recurso do ambiente de execucao registra as chamadas de funcoes, inclusive chamadas recursivas?","options":["A pilha de chamadas (call stack)","A tabela hash do sistema","A fila circular de impressao","A matriz de adjacencia"],"correct":0,"explanation":"Cada chamada de funcao utiliza um registro na pilha de chamadas, com parametros e variaveis locais.","id":13},{"area":1,"question":"Qual e uma diferenca geral entre uma solucao iterativa e uma recursiva?","options":["A iterativa usa repeticao; a recursiva utiliza chamadas de funcao para subproblemas","A iterativa nao pode utilizar variaveis","A recursiva nao possui condicao de parada","A recursiva sempre utiliza menos memoria"],"correct":0,"explanation":"A iteracao costuma usar estruturas de repeticao; a recursao expressa a solucao por chamadas a si mesma.","id":14},{"area":1,"question":"Na analise de algoritmos, a notacao Big O descreve principalmente:","options":["O nome do programador que escreveu o codigo","O crescimento do custo de tempo ou espaco em funcao do tamanho da entrada","A quantidade exata de caracteres do programa","A frequencia do processador em GHz"],"correct":1,"explanation":"Big O representa uma ordem de crescimento assintotico, permitindo comparar algoritmos conforme a entrada aumenta.","id":15},{"area":1,"question":"Um algoritmo que percorre uma vez todos os n elementos de um vetor tende a ter complexidade:","options":["O(1)","O(log n)","O(n)","O(n^2)"],"correct":2,"explanation":"Uma passagem proporcional a n elementos caracteriza tempo linear, O(n).","id":16},{"area":1,"question":"Dois lacos aninhados, cada um realizando aproximadamente n iteracoes, tendem a produzir complexidade:","options":["O(1)","O(log n)","O(n)","O(n^2)"],"correct":3,"explanation":"A multiplicacao de n iteracoes externas por n internas resulta em aproximadamente n ao quadrado operacoes.","id":17},{"area":1,"question":"Por que a analise assintotica e util ao comparar algoritmos?","options":["Porque permite avaliar o crescimento do custo sem depender de um computador especifico","Porque determina a cor da saida do programa","Porque elimina a necessidade de testar a corretude","Porque informa sempre o tempo exato em segundos"],"correct":0,"explanation":"A analise assintotica compara o comportamento de crescimento dos algoritmos de forma independente de detalhes de hardware.","id":18},{"area":2,"question":"Em C, um vetor e uma estrutura que normalmente armazena:","options":["Valores de tipos diferentes em qualquer posicao, sem declaracao","Elementos de um mesmo tipo em uma sequencia indexada","Apenas enderecos de funcoes","Somente elementos organizados em forma de arvore"],"correct":1,"explanation":"Um vetor armazena elementos de um mesmo tipo, acessados por indices.","id":19},{"area":2,"question":"Em C, considerando int v[8], quais indices sao validos?","options":["1 ate 8","0 ate 8","0 ate 7","-1 ate 6"],"correct":2,"explanation":"O primeiro indice em C e 0; para oito elementos, o ultimo indice valido e 7.","id":20},{"area":2,"question":"Qual e uma vantagem do acesso direto a uma posicao de um vetor por indice?","options":["A posicao pode ser acessada em tempo constante, O(1), na implementacao usual","O vetor passa a ter tamanho ilimitado","Todos os elementos sao ordenados automaticamente","Nao e necessario conhecer o tipo dos elementos"],"correct":0,"explanation":"O endereco de um elemento de vetor pode ser calculado diretamente a partir do indice.","id":21},{"area":2,"question":"Uma matriz bidimensional organiza seus elementos em:","options":["Pilhas e filas","Vertices e arestas","Linhas e colunas","Raizes e folhas"],"correct":2,"explanation":"A matriz bidimensional representa uma tabela de valores organizada por linhas e colunas.","id":22},{"area":2,"question":"Em C, qual expressao acessa o elemento da linha i e coluna j de uma matriz m declarada como int m[3][4]?","options":["m(i,j)","m[i][j]","m{i,j}","m[i,j]"],"correct":1,"explanation":"A notacao de dois pares de colchetes acessa primeiro a linha i e depois a coluna j.","id":23},{"area":2,"question":"Qual alternativa descreve melhor a diferenca entre uma variavel simples e um vetor?","options":["A variavel simples armazena um valor; o vetor armazena uma sequencia indexada de valores do mesmo tipo","A variavel simples sempre usa memoria dinamica; o vetor nunca usa memoria","O vetor armazena somente caracteres","Nao existe diferenca entre eles"],"correct":0,"explanation":"Uma variavel simples representa um valor; o vetor permite organizar varios elementos em uma estrutura indexada.","id":24},{"area":2,"question":"O que caracteriza um conjunto dinamico de dados?","options":["Sua quantidade de elementos e necessariamente fixa desde a compilacao","Pode receber insercoes e remocoes durante a execucao","Nao permite operacoes de busca","Armazena apenas valores booleanos"],"correct":1,"explanation":"Um conjunto dinamico pode variar de tamanho de acordo com as operacoes realizadas durante a execucao.","id":25},{"area":2,"question":"Em uma implementacao usual de vetor, os elementos ficam armazenados:","options":["Em posicoes de memoria contiguas","Sempre em nos independentes ligados por ponteiros","Em arquivos separados","Em vertices sem ordem"],"correct":0,"explanation":"Os elementos de um vetor ficam organizados sequencialmente em uma regiao contigua de memoria.","id":26},{"area":3,"question":"Na busca sequencial (linear), como os elementos de um vetor sao examinados?","options":["Por meio de saltos que descartam sempre metade do vetor","Um a um, ate encontrar o valor ou chegar ao fim","Somente nas posicoes pares","Apenas depois de transformar o vetor em lista ligada"],"correct":1,"explanation":"A busca sequencial percorre os elementos em ordem, sem exigir que o vetor esteja ordenado.","id":27},{"area":3,"question":"Qual requisito e fundamental para aplicar corretamente a busca binaria em um vetor?","options":["O vetor precisa estar ordenado segundo o criterio de busca","O vetor precisa conter somente numeros negativos","O tamanho deve ser obrigatoriamente primo","Todos os valores precisam ser iguais"],"correct":0,"explanation":"A busca binaria compara o valor procurado com o elemento central e elimina metade do intervalo; isso exige ordenacao.","id":28},{"area":3,"question":"A cada etapa da busca binaria, quando o valor procurado nao e igual ao elemento central:","options":["O algoritmo examina todos os elementos novamente","O intervalo de busca e reduzido a uma das metades","O vetor e automaticamente invertido","O elemento central e removido"],"correct":1,"explanation":"A busca binaria descarta a metade que nao pode conter a chave e continua na outra metade.","id":29},{"area":3,"question":"Ao inserir um elemento em uma posicao intermediaria de um vetor cheio de elementos validos, em geral e necessario:","options":["Deslocar elementos para a direita para abrir espaco","Apagar o primeiro e o ultimo elementos","Converter a matriz em uma pilha","Alterar o tipo de todos os elementos"],"correct":0,"explanation":"A insercao em uma posicao ocupada exige deslocar os elementos posteriores para a direita, desde que haja capacidade.","id":30},{"area":3,"question":"Ao remover um elemento de uma posicao intermediaria de um vetor, a operacao normalmente exige:","options":["Deslocar os elementos posteriores uma posicao para a esquerda","Deslocar todos os elementos para fora da memoria","Duplicar o tamanho do vetor automaticamente","Trocar todos os valores por NULL"],"correct":0,"explanation":"O deslocamento para a esquerda fecha a lacuna deixada pela remocao.","id":31},{"area":3,"question":"Qual e o custo tipico de uma busca sequencial no pior caso em um vetor com n elementos?","options":["O(1)","O(log n)","O(n)","O(n^2)"],"correct":2,"explanation":"No pior caso, a busca sequencial examina todos os n elementos.","id":32},{"area":3,"question":"Qual e o custo tipico da busca binaria em um vetor ordenado com n elementos?","options":["O(n^2)","O(log n)","O(n)","O(1) em todos os casos"],"correct":1,"explanation":"A reducao sucessiva do intervalo pela metade produz crescimento logaritmico.","id":33},{"area":3,"question":"Ao procurar um valor que nao existe em um vetor usando busca sequencial, o algoritmo precisa, no pior caso:","options":["Examinar todos os elementos","Examinar apenas o primeiro elemento","Ordenar o vetor em ordem decrescente","Criar uma arvore binaria"],"correct":0,"explanation":"Como o valor pode estar em qualquer posicao, a busca precisa verificar todas as posicoes para concluir que ele nao existe.","id":34},{"area":3,"question":"Em um vetor mantido em ordem crescente, qual sequencia de acoes e adequada para inserir um novo valor mantendo a ordenacao?","options":["Inserir sempre na primeira posicao, sem deslocar dados","Encontrar a posicao de insercao e deslocar os elementos seguintes para a direita","Inserir no final e deixar o vetor desordenado","Remover o menor elemento antes de inserir"],"correct":1,"explanation":"E necessario localizar a posicao correta e abrir espaco deslocando os elementos maiores.","id":35},{"area":4,"question":"Na ordenacao por selecao (Selection Sort), em cada passagem tipica o algoritmo:","options":["Seleciona o menor elemento da parte ainda nao ordenada e o coloca na posicao correta","Intercala duas listas ligadas sem comparacoes","Percorre somente os elementos pares","Insere todos os valores em uma tabela hash"],"correct":0,"explanation":"A ordenacao por selecao procura o menor elemento da regiao nao ordenada e o troca para a proxima posicao.","id":36},{"area":4,"question":"Na ordenacao por insercao (Insertion Sort), a parte ja processada do vetor e mantida:","options":["Sempre em ordem decrescente","Ordenada, recebendo cada novo elemento em sua posicao adequada","Sem qualquer ordem definida","Com todos os elementos duplicados"],"correct":1,"explanation":"O Insertion Sort amplia uma regiao ordenada, inserindo nela o proximo elemento.","id":37},{"area":4,"question":"Qual operacao e caracteristica do Bubble Sort (ordenacao por flutuacao)?","options":["Comparar elementos adjacentes e troca-los quando estao fora da ordem desejada","Construir uma arvore de busca para cada elemento","Calcular o MDC dos elementos","Dividir sempre o vetor em tres partes iguais"],"correct":0,"explanation":"O Bubble Sort compara pares adjacentes e realiza trocas, repetindo passagens pelo vetor.","id":38},{"area":4,"question":"Qual e a ideia central do Merge Sort (ordenacao por intercalacao)?","options":["Dividir o conjunto em partes menores, ordena-las e depois intercalar as partes ordenadas","Escolher sempre o menor elemento sem dividir o problema","Ordenar apenas o primeiro e o ultimo valores","Aplicar uma busca linear em cada posicao"],"correct":0,"explanation":"O Merge Sort segue a estrategia de divisao e conquista: divide, ordena recursivamente e combina as partes.","id":39},{"area":4,"question":"Na etapa de intercalacao do Merge Sort, o que acontece?","options":["Duas sequencias ja ordenadas sao combinadas em uma sequencia ordenada","Todos os elementos sao descartados","O vetor e transformado em grafo direcionado","Apenas os valores repetidos sao mantidos"],"correct":0,"explanation":"A intercalacao compara os primeiros elementos disponiveis das partes e monta uma sequencia final ordenada.","id":40},{"area":4,"question":"Qual e a complexidade de tempo tipica do Merge Sort em seus casos usuais?","options":["O(1)","O(log n)","O(n log n)","O(n^3)"],"correct":2,"explanation":"O Merge Sort divide o problema em niveis logaritmicos e realiza trabalho linear por nivel, resultando em O(n log n).","id":41},{"area":4,"question":"Em uma ordenacao crescente por Bubble Sort, quando os elementos adjacentes v[j] e v[j+1] devem ser trocados?","options":["Quando v[j] e menor que v[j+1]","Quando v[j] e maior que v[j+1]","Quando ambos sao necessariamente iguais a zero","Nunca, pois Bubble Sort nao realiza trocas"],"correct":1,"explanation":"Para ordem crescente, a troca corrige o par quando o elemento da esquerda e maior que o da direita.","id":42},{"area":4,"question":"Na ordenacao por selecao, qual operacao e repetida para cada posicao ainda nao fixada?","options":["Encontrar o menor elemento restante","Percorrer os vertices de um grafo em largura","Alocar um novo no para cada comparacao","Remover o elemento central do vetor"],"correct":0,"explanation":"A cada etapa, a selecao localiza o menor valor na parte nao ordenada e o posiciona no inicio dessa parte.","id":43},{"area":4,"question":"Por que a ordenacao por insercao pode ser conveniente quando os dados ja estao quase ordenados?","options":["Porque pode realizar poucas movimentacoes e comparacoes adicionais nesse cenario","Porque nao compara elementos","Porque transforma automaticamente o vetor em lista circular","Porque sempre executa em O(1)"],"correct":0,"explanation":"Com poucos deslocamentos necessarios, o Insertion Sort pode ter bom desempenho em entradas pequenas ou quase ordenadas.","id":44},{"area":4,"question":"Ao comparar algoritmos de ordenacao, qual criterio e pertinente para estudar sua eficiencia?","options":["Quantidade de comparacoes e movimentacoes em funcao do tamanho da entrada","Cor da tela do programa","Nome do arquivo-fonte","Quantidade de comentarios no codigo"],"correct":0,"explanation":"Comparacoes, trocas e crescimento do custo ajudam a avaliar a eficiencia dos algoritmos de ordenacao.","id":45},{"area":5,"question":"Em C, o que um ponteiro armazena?","options":["O endereco de memoria de um dado ou objeto","Obrigatoriamente o valor de uma variavel float","O tamanho de um arquivo PDF","A quantidade de linhas do codigo-fonte"],"correct":0,"explanation":"Um ponteiro guarda um endereco de memoria e permite acessar indiretamente o objeto localizado nesse endereco.","id":46},{"area":5,"question":"Qual operador em C e utilizado para obter o endereco de uma variavel?","options":["*","&","%","!"],"correct":1,"explanation":"O operador & (endereco de) retorna o endereco de memoria da variavel.","id":47},{"area":5,"question":"Qual operador em C permite acessar o valor armazenado no endereco apontado por um ponteiro?","options":["&","*","#","%"],"correct":1,"explanation":"O operador * realiza a indirecao, acessando o objeto apontado pelo ponteiro.","id":48},{"area":5,"question":"Qual funcao da biblioteca stdlib.h solicita um bloco de memoria dinamica?","options":["printf","malloc","strlen","fopen"],"correct":1,"explanation":"malloc solicita um bloco de memoria e retorna um ponteiro para o inicio do bloco, ou NULL se a alocacao falhar.","id":49},{"area":5,"question":"Qual funcao e utilizada para liberar um bloco anteriormente obtido por malloc?","options":["free","remove","close","scanf"],"correct":0,"explanation":"free devolve ao gerenciador de memoria o bloco dinamico que nao sera mais utilizado.","id":50},{"area":5,"question":"Em uma lista simplesmente ligada, um no normalmente armazena:","options":["Um dado e um ponteiro para o proximo no","Somente um indice fixo de vetor","Duas matrizes completas","Apenas o endereco do primeiro no da lista"],"correct":0,"explanation":"Cada no contem a informacao armazenada e um elo, geralmente um ponteiro, para o proximo no.","id":51},{"area":5,"question":"Em uma lista simplesmente ligada linear, o campo proximo do ultimo no normalmente contem:","options":["O endereco do primeiro no, obrigatoriamente","NULL, indicando que nao ha proximo no","O tamanho total da memoria RAM","O valor do menor elemento"],"correct":1,"explanation":"Em uma lista linear simplesmente ligada, NULL marca o final da sequencia.","id":52},{"area":5,"question":"Qual vantagem das listas ligadas e destacada em comparacao com vetores?","options":["Inserir ou remover elementos sem deslocar uma sequencia inteira de elementos","Acessar qualquer elemento por indice em tempo constante","Nao utilizar memoria para armazenar os nos","Manter automaticamente todos os elementos ordenados"],"correct":0,"explanation":"Quando a posicao do no ou o no anterior e conhecido, a alteracao pode ser feita ajustando ponteiros, sem deslocar os demais nos.","id":53},{"area":5,"question":"Em uma lista ligada circular, o que caracteriza o ultimo no?","options":["Seu ponteiro proximo aponta para o primeiro no da lista","Seu ponteiro proximo aponta sempre para NULL","Ele nao possui campo de dados","Ele precisa ser obrigatoriamente o menor valor"],"correct":0,"explanation":"Na lista circular, o ultimo no liga-se novamente ao primeiro, fechando o ciclo.","id":54},{"area":5,"question":"Por que uma lista ligada e adequada quando a quantidade de elementos nao e conhecida antecipadamente?","options":["Porque pode crescer e diminuir por alocacao e liberacao de nos conforme a necessidade","Porque possui sempre capacidade fixa definida no vetor","Porque nao utiliza ponteiros","Porque todos os nos ficam armazenados em uma unica variavel"],"correct":0,"explanation":"A alocacao dinamica permite criar e liberar nos ao longo da execucao, acompanhando o tamanho do conjunto.","id":55},{"area":6,"question":"Qual principio define o funcionamento de uma pilha?","options":["FIFO - o primeiro a entrar e o primeiro a sair","LIFO - o ultimo a entrar e o primeiro a sair","Acesso aleatorio sem ordem","Ordenacao automatica por valor"],"correct":1,"explanation":"LIFO significa Last In, First Out: a ultima informacao inserida e a primeira removida.","id":56},{"area":6,"question":"Qual operacao insere um novo elemento no topo de uma pilha?","options":["POP","PUSH (empilha)","ENQUEUE","DEQUEUE"],"correct":1,"explanation":"PUSH ou Empilha(P, M) coloca um novo elemento no topo da pilha.","id":57},{"area":6,"question":"Qual operacao remove o elemento que esta no topo da pilha?","options":["POP (desempilha)","PUSH","ENQUEUE","FRONT"],"correct":0,"explanation":"POP ou Desempilha(P) retira o elemento do topo da pilha.","id":58},{"area":6,"question":"O que a operacao Topo(P) faz em uma pilha?","options":["Remove todos os elementos da pilha","Consulta o elemento do topo sem remove-lo","Insere um elemento na base","Inverte a ordem de todos os elementos"],"correct":1,"explanation":"Topo(P), tambem chamada TOP ou PEEK, consulta o elemento mais recente sem retira-lo.","id":59},{"area":6,"question":"Considere uma pilha vazia. Apos PUSH(10), PUSH(20) e PUSH(30), qual elemento sera removido primeiro por POP?","options":["10","20","30","Nenhum, pois PUSH nao insere dados"],"correct":2,"explanation":"O elemento 30 foi o ultimo inserido e, pelo principio LIFO, sera o primeiro removido.","id":60},{"area":6,"question":"Qual operacao abstrata verifica se uma pilha esta sem elementos?","options":["Vazia(P)","Ordena(P)","Enfileira(P)","Adjacente(P)"],"correct":0,"explanation":"Vazia(P) consulta se a pilha nao contem elementos, permitindo evitar operacoes de retirada invalidas.","id":61},{"area":6,"question":"Na implementacao estatica de uma pilha apresentada no guia da Semana 6, qual estrutura e utilizada?","options":["Um vetor com capacidade predefinida","Uma matriz de adjacencia","Um grafo direcionado","Um arquivo texto sem indices"],"correct":0,"explanation":"A implementacao estatica usa vetor e possui um limite de capacidade estabelecido previamente.","id":62},{"area":6,"question":"Na implementacao dinamica de uma pilha com lista ligada, como os elementos sao organizados?","options":["Em nos ligados por ponteiros, alocados conforme a necessidade","Em posicoes fixas de uma matriz de adjacencia","Em uma sequencia de tamanho imutavel","Em uma lista que permite retirar apenas o elemento do meio"],"correct":0,"explanation":"A pilha dinamica utiliza uma lista ligada, criando nos com alocacao dinamica e manipulando o topo por ponteiros.","id":63},{"area":7,"question":"Qual principio define o funcionamento de uma fila tradicional?","options":["LIFO - ultimo a entrar, primeiro a sair","FIFO - primeiro a entrar, primeiro a sair","Acesso exclusivo ao elemento do meio","Ordem determinada por uma funcao hash"],"correct":1,"explanation":"FIFO significa First In, First Out: o primeiro elemento inserido e o primeiro a ser removido.","id":64},{"area":7,"question":"Em uma fila, onde normalmente ocorre a insercao de um novo elemento?","options":["Na frente, onde ocorre a remocao","No final da fila","Em qualquer posicao escolhida aleatoriamente","Sempre no centro"],"correct":1,"explanation":"A operacao de insercao coloca o novo elemento no final da fila.","id":65},{"area":7,"question":"Em uma fila, de onde normalmente e removido o proximo elemento a ser atendido?","options":["Do final","Da frente (inicio)","Do meio","Da posicao de maior indice, independentemente da ordem"],"correct":1,"explanation":"A remocao ocorre na frente, preservando a ordem de chegada dos elementos.","id":66},{"area":7,"question":"Qual situacao cotidiana representa bem o principio FIFO de uma fila?","options":["Uma pilha de pratos em que o prato de cima sai primeiro","Pessoas aguardando atendimento, na ordem em que chegaram","Uma arvore de diretorios","Uma tabela de espalhamento"],"correct":1,"explanation":"A fila de atendimento segue a ordem de chegada: quem chega primeiro tende a ser atendido primeiro.","id":67},{"area":7,"question":"Qual problema uma fila circular implementada em vetor procura resolver?","options":["O desperdicio de posicoes livres no inicio do vetor depois de remocoes","A impossibilidade de inserir no final","A necessidade de ordenar os elementos a cada operacao","A falta de indices numericos"],"correct":0,"explanation":"A estrutura circular permite que os indices retornem ao inicio e reutilizem espacos liberados.","id":68},{"area":7,"question":"Em uma fila circular com indices iniciados em 1 e capacidade N, como calcular a proxima posicao apos o indice k?","options":["k + N","(k mod N) + 1","(k + 1) * N","k - N - 1"],"correct":1,"explanation":"A formula (k mod N) + 1 faz o indice avancar e retornar a 1 depois da ultima posicao N.","id":69},{"area":7,"question":"Segundo a representacao de fila circular apresentada no Guia da Semana 7, qual condicao indica fila cheia?","options":["Frente igual a (final mod N) + 1","Frente igual a zero em qualquer situacao","Final sempre igual a N, mesmo apos remocoes","Todos os elementos possuem o mesmo valor"],"correct":0,"explanation":"Na convencao apresentada no guia, a condicao de fila cheia e frente = (final mod N) + 1, evitando sobreposicao.","id":70},{"area":7,"question":"Qual e um exemplo de aplicacao de filas citado no Guia da Semana 7?","options":["Percurso em-ordem de uma arvore","Spooler de impressao, buffer de transmissao e escalonamento de processos","Calculo do indice de uma tabela hash","Ordenacao por selecao de um vetor"],"correct":1,"explanation":"Filas organizam requisicoes de impressao, dados em buffers e tarefas que aguardam processamento.","id":71},{"area":8,"question":"Como uma arvore e classificada em relacao a vetores, pilhas e filas?","options":["Estrutura nao linear, com organizacao hierarquica","Estrutura linear de uma unica dimensao","Estrutura que so pode armazenar caracteres","Tipo especial de tabela hash"],"correct":0,"explanation":"Arvores sao estruturas nao lineares que organizam os elementos em relacoes hierarquicas.","id":72},{"area":8,"question":"Qual e o nome do no que nao possui pai em uma arvore?","options":["Folha","Raiz","Aresta","Sublista"],"correct":1,"explanation":"A raiz e o no inicial da arvore e nao possui pai.","id":73},{"area":8,"question":"Como e chamado um no de arvore que nao possui filhos?","options":["Raiz obrigatoriamente","Aresta","Folha","Pivo"],"correct":2,"explanation":"Folhas sao nos finais que nao possuem filhos.","id":74},{"area":8,"question":"Em uma arvore binaria, cada no pode possuir no maximo quantos filhos?","options":["Um","Dois","Tres","Quatro"],"correct":1,"explanation":"Uma arvore binaria admite no maximo dois filhos por no: o esquerdo e o direito.","id":75},{"area":8,"question":"Na implementacao de um no de arvore binaria em C, quais campos de ponteiro sao usuais para ligar as subarvores?","options":["*esq e *dir","*frente e *final","*topo e *base","*linha e *coluna"],"correct":0,"explanation":"O registro de um no pode conter o dado e dois ponteiros: um para o filho esquerdo e outro para o direito.","id":76},{"area":8,"question":"Em uma arvore binaria de busca (BST) convencional, os valores menores que o valor do no ficam:","options":["Na subarvore direita","Na subarvore esquerda","Somente nas folhas do nivel mais baixo","Em uma fila independente"],"correct":1,"explanation":"Na BST convencional, os valores menores ficam a esquerda e os maiores a direita do no.","id":77},{"area":8,"question":"Qual e a ordem do percurso em-ordem (in-order) em uma arvore binaria?","options":["Raiz, esquerda, direita","Esquerda, raiz, direita","Esquerda, direita, raiz","Direita, raiz, esquerda sempre"],"correct":1,"explanation":"O percurso em-ordem visita primeiro a subarvore esquerda, depois a raiz e por fim a subarvore direita.","id":78},{"area":8,"question":"Qual e a ordem do percurso pre-ordem (pre-order)?","options":["Raiz, esquerda, direita","Esquerda, raiz, direita","Esquerda, direita, raiz","Direita, esquerda, raiz"],"correct":0,"explanation":"No pre-ordem, a raiz e visitada antes das subarvores esquerda e direita.","id":79},{"area":8,"question":"O que pode ocorrer com o custo de busca em uma BST muito desbalanceada, semelhante a uma lista encadeada?","options":["A busca passa a ser sempre O(1)","A busca pode chegar a O(n)","A busca deixa de comparar valores","A arvore se transforma automaticamente em fila circular"],"correct":1,"explanation":"Se a arvore se degenera em uma cadeia, a altura pode crescer proporcionalmente a n, tornando a busca O(n).","id":80},{"area":8,"question":"Qual e a vantagem de uma BST balanceada em relacao a uma BST muito desbalanceada?","options":["Mantem altura menor e permite buscas tipicamente em O(log n)","Elimina a necessidade de comparar chaves","Armazena os elementos somente em uma matriz","Garante que todos os nos sejam folhas"],"correct":0,"explanation":"Uma arvore balanceada controla sua altura, permitindo que a busca descarte ramos e tenha custo logaritmico.","id":81},{"area":9,"question":"Qual e a funcao principal de uma funcao de espalhamento (hash function)?","options":["Transformar uma chave em um indice da tabela","Ordenar todos os registros em ordem alfabetica","Percorrer uma arvore em pos-ordem","Remover automaticamente os valores repetidos"],"correct":0,"explanation":"A funcao hash calcula uma posicao da tabela a partir da chave que se deseja armazenar ou buscar.","id":82},{"area":9,"question":"Pelo metodo da divisao, usando indices iniciados em zero, qual formula representa uma funcao hash simples?","options":["h(k) = k + m","h(k) = k mod m","h(k) = k * m","h(k) = m - k"],"correct":1,"explanation":"O metodo da divisao utiliza o resto da divisao da chave k pelo tamanho m da tabela.","id":83},{"area":9,"question":"Uma tabela hash possui tamanho m = 10 e utiliza h(k) = k mod m com indices iniciados em zero. Qual indice recebe a chave 12?","options":["0","1","2","10"],"correct":2,"explanation":"12 mod 10 = 2; portanto, a chave 12 e direcionada ao indice 2.","id":84},{"area":9,"question":"Em uma tabela de tamanho m = 10, utilizando a convencao de indices iniciados em 1, qual formula foi apresentada no Guia da Semana 9?","options":["h(k) = (k mod m) + 1","h(k) = ((k - 1) mod m) + 1","h(k) = k * m + 1","h(k) = m - k - 1"],"correct":1,"explanation":"Para indices iniciados em 1, o guia apresenta h(k) = ((k - 1) mod m) + 1.","id":85},{"area":9,"question":"Quando ocorre uma colisao em uma tabela hash?","options":["Quando duas chaves diferentes sao direcionadas para o mesmo indice","Quando uma chave e consultada uma unica vez","Quando a tabela esta vazia","Quando todos os indices sao consecutivos"],"correct":0,"explanation":"Colisao ocorre quando chaves distintas produzem a mesma posicao na tabela.","id":86},{"area":9,"question":"No tratamento de colisoes por encadeamento direto, o que e feito?","options":["Os elementos com o mesmo indice sao armazenados em uma lista ligada associada a essa posicao","A tabela e apagada e recriada a cada colisao","O valor da chave e convertido em raiz de uma arvore obrigatoriamente","As chaves repetidas sao descartadas sem consulta"],"correct":0,"explanation":"No encadeamento, cada posicao da tabela referencia uma lista com os elementos que colidiram naquele indice.","id":87},{"area":9,"question":"No enderecamento aberto com teste linear, quando a posicao calculada esta ocupada, a busca por espaco livre:","options":["Examina posicoes seguintes de forma sequencial, seguindo o ciclo da tabela","Retorna sempre ao primeiro indice e substitui o valor existente","Abandona imediatamente a insercao","Transforma a tabela em uma pilha"],"correct":0,"explanation":"O teste linear percorre as posicoes seguintes, com retorno circular ao inicio, ate encontrar uma posicao livre.","id":88},{"area":9,"question":"Qual problema pode ser favorecido pelo agrupamento de posicoes ocupadas no enderecamento aberto linear?","options":["Clustering (agrupamento), que pode aumentar o custo das sondagens","Underflow de uma pilha","Perda da raiz de uma arvore","Inversao da ordem FIFO"],"correct":0,"explanation":"O agrupamento de posicoes ocupadas pode aumentar o numero de sondagens necessarias para inserir ou buscar elementos.","id":89},{"area":9,"question":"Qual recomendacao aparece no Guia da Semana 9 para o tamanho da tabela, visando favorecer o espalhamento?","options":["Utilizar sempre o numero zero","Escolher, idealmente, um tamanho primo","Escolher apenas numeros pares multiplos de dez","Definir o tamanho igual a uma das chaves armazenadas"],"correct":1,"explanation":"O guia recomenda que o tamanho m da tabela seja idealmente primo para favorecer o espalhamento e reduzir colisoes em aplicacoes do metodo.","id":90},{"area":10,"question":"Na teoria dos grafos, como sao chamados os elementos que representam pontos ou entidades?","options":["Vertices","Pivos","Folhas","Indices de vetor"],"correct":0,"explanation":"Um grafo e composto por vertices e arestas que representam conexoes entre eles.","id":91},{"area":10,"question":"Em um grafo, o que representa uma aresta?","options":["Uma conexao entre dois vertices","O endereco de memoria de uma variavel","A raiz de uma arvore","O tamanho do vetor de adjacencia"],"correct":0,"explanation":"A aresta representa uma relacao ou ligacao entre vertices.","id":92},{"area":10,"question":"Qual diferenca caracteriza um grafo direcionado em relacao a um nao direcionado?","options":["No direcionado, as arestas possuem sentido; no nao direcionado, a ligacao e mutua","No direcionado nao existem vertices","No nao direcionado todas as arestas possuem peso negativo","O direcionado so pode ser armazenado em matriz"],"correct":0,"explanation":"Em um digrafo, uma aresta de A para B nao implica automaticamente uma aresta de B para A.","id":93},{"area":10,"question":"Qual e uma caracteristica da matriz de adjacencia usada para representar um grafo?","options":["Utiliza uma matriz que indica se pares de vertices estao conectados","Armazena cada vertice exclusivamente em uma pilha","So pode representar grafos sem arestas","Nao permite verificar a existencia de ligacoes"],"correct":0,"explanation":"A matriz de adjacencia registra as conexoes entre pares de vertices, geralmente com valores 0 e 1 ou pesos.","id":94},{"area":10,"question":"Qual e a principal desvantagem da matriz de adjacencia destacada no Guia da Semana 10?","options":["Consumo de memoria proporcional a V ao quadrado, mesmo em grafos esparsos","Impossibilidade de representar grafos direcionados","Necessidade de alocacao de um no por aresta em uma lista ligada","Impossibilidade de consultar uma conexao diretamente"],"correct":0,"explanation":"A matriz ocupa O(V^2) espaco e pode desperdiçar memoria quando ha poucas arestas.","id":95},{"area":10,"question":"Na lista de adjacencia, como os vizinhos de cada vertice sao representados?","options":["Por uma colecao/lista associada a cada vertice, contendo seus vertices adjacentes","Por uma unica variavel global sem identificacao de vertice","Por uma matriz quadrada obrigatoria","Por uma pilha que armazena somente o vertice raiz"],"correct":0,"explanation":"A lista de adjacencia associa a cada vertice uma lista com seus vizinhos, sendo eficiente para grafos esparsos.","id":96},{"area":10,"question":"Qual estrutura de dados e tipicamente utilizada pela busca em largura (BFS)?","options":["Fila","Pilha","Tabela hash","Arvore de busca binaria obrigatoria"],"correct":0,"explanation":"A BFS utiliza uma fila para explorar primeiro os vertices da fronteira mais proxima, nivel por nivel.","id":97},{"area":10,"question":"Qual estrutura de dados e tipicamente utilizada pela busca em profundidade (DFS) em uma versao iterativa?","options":["Fila","Pilha","Fila circular obrigatoriamente","Tabela de espalhamento"],"correct":1,"explanation":"A DFS pode usar uma pilha explicita; na versao recursiva, a pilha de chamadas cumpre esse papel.","id":98},{"area":10,"question":"Por que os algoritmos de busca em grafos mantem um registro de vertices visitados?","options":["Para evitar revisitar vertices indefinidamente e reduzir ciclos na exploracao","Para ordenar os vertices em ordem alfabetica","Para converter o grafo em uma matriz de inteiros","Para permitir somente arestas direcionadas"],"correct":0,"explanation":"O controle de visitados impede repeticoes desnecessarias e evita que ciclos provoquem exploracao infinita.","id":99},{"area":10,"question":"Qual e o objetivo do algoritmo de Dijkstra em um grafo ponderado?","options":["Encontrar caminhos de menor custo a partir de um vertice de origem, com pesos nao negativos","Ordenar os vertices pelo nome","Calcular o numero de folhas de uma arvore","Encontrar somente ciclos negativos"],"correct":0,"explanation":"Dijkstra calcula caminhos minimos a partir de uma origem quando os pesos das arestas sao nao negativos.","id":100}];
const AREAS = [
  'Fundamentos e história dos algoritmos',
  'Recursividade e análise de complexidade',
  'Vetores, matrizes e conjuntos dinâmicos',
  'Busca, inserção e remoção em vetores',
  'Algoritmos de ordenação',
  'Ponteiros, memória dinâmica e listas ligadas',
  'Pilhas (LIFO)',
  'Filas (FIFO e filas circulares)',
  'Árvores binárias e árvores de busca (BST)',
  'Tabelas de espalhamento (Hash)',
  'Grafos, BFS, DFS e Dijkstra'
];
const TOTAL_QUESTIONS = 20;
const QUESTION_VALUE = 0.5;
const MAX_SCORE = 10;
const DURATION_MS = 60 * 60 * 1000;
const STORAGE = {
  profile: 'edms_profile_v1',
  current: 'edms_current_v1',
  history: 'edms_history_v1'
};

const root = document.getElementById('app');
const toastElement = document.getElementById('toast');
const installButton = document.getElementById('installButton');
const soundButton = document.getElementById('soundButton');
let timerInterval = null;
let toastTimeout = null;
let deferredInstallPrompt = null;

// Áudio sintetizado com Web Audio API: não depende de arquivos externos.
const SOUND_STORAGE_KEY = 'edms_sound_preferences_v1';
const soundPrefs = safeRead(SOUND_STORAGE_KEY, { enabled: true, volume: 0.28 });
let audioContext = null;
let masterGain = null;
let audioUnlocked = false;
let openingTimer = null;
let openingStep = 0;

function saveSoundPrefs() { safeWrite(SOUND_STORAGE_KEY, soundPrefs); }
function updateSoundUI() {
  if (soundButton) {
    const ready = audioUnlocked && soundPrefs.enabled;
    soundButton.classList.toggle('is-on', ready);
    soundButton.setAttribute('aria-pressed', ready ? 'true' : 'false');
    soundButton.textContent = ready ? '♫ Som ativado' : '♫ Ativar som';
    soundButton.setAttribute('aria-label', ready ? 'Desativar música e efeitos sonoros' : 'Ativar música e efeitos sonoros');
  }
  const volume = document.getElementById('soundVolume');
  const volumeValue = document.getElementById('soundVolumeValue');
  if (volume) volume.value = String(Math.round((soundPrefs.volume ?? 0.28) * 100));
  if (volumeValue) volumeValue.textContent = `${Math.round((soundPrefs.volume ?? 0.28) * 100)}%`;
}
function ensureAudioGraph() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext) {
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = Math.max(0, Math.min(1, Number(soundPrefs.volume ?? 0.28)));
    masterGain.connect(audioContext.destination);
  }
  return audioContext;
}
async function unlockAudio() {
  const ctx = ensureAudioGraph();
  if (!ctx) return false;
  try {
    if (ctx.state === 'suspended') await ctx.resume();
    audioUnlocked = ctx.state === 'running';
    return audioUnlocked;
  } catch (_) { return false; }
}
function playTone(frequency, duration, options = {}) {
  if (!soundPrefs.enabled || !audioUnlocked || !audioContext || !masterGain) return;
  const ctx = audioContext;
  const when = options.when ?? ctx.currentTime + 0.015;
  const osc = ctx.createOscillator();
  const envelope = ctx.createGain();
  osc.type = options.type || 'sine';
  osc.frequency.setValueAtTime(frequency, when);
  if (options.endFrequency) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, options.endFrequency), when + duration);
  }
  const peak = Math.max(0.0001, options.level ?? 0.16);
  envelope.gain.setValueAtTime(0.0001, when);
  envelope.gain.exponentialRampToValueAtTime(peak, when + Math.min(0.035, duration * 0.2));
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(envelope);
  envelope.connect(masterGain);
  osc.start(when);
  osc.stop(when + duration + 0.025);
  osc.onended = () => { try { osc.disconnect(); envelope.disconnect(); } catch (_) {} };
}
function stopOpeningMusic() {
  if (openingTimer !== null) {
    clearInterval(openingTimer);
    openingTimer = null;
  }
}
function startOpeningMusic() {
  if (!soundPrefs.enabled || !audioUnlocked || state.view !== 'home' || openingTimer !== null) return;
  // Tema eletrônico curto, suave e cíclico para a tela inicial.
  const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 783.99,
                  523.25, 659.25, 783.99, 987.77, 880.00, 783.99, 659.25, 587.33];
  const bass = [130.81, 146.83, 174.61, 196.00];
  const tick = () => {
    if (state.view !== 'home' || !soundPrefs.enabled || !audioUnlocked) { stopOpeningMusic(); return; }
    const now = audioContext.currentTime + 0.02;
    const note = melody[openingStep % melody.length];
    playTone(note, 0.34, { when: now, level: 0.075, type: 'sine' });
    playTone(note * 2, 0.23, { when: now + 0.035, level: 0.018, type: 'triangle' });
    if (openingStep % 4 === 0) {
      const bassNote = bass[Math.floor(openingStep / 4) % bass.length];
      playTone(bassNote, 0.78, { when: now, level: 0.052, type: 'triangle' });
    }
    openingStep = (openingStep + 1) % melody.length;
  };
  tick();
  openingTimer = setInterval(tick, 430);
}
function playAnswerSound(isCorrect) {
  if (!soundPrefs.enabled || !audioUnlocked) return;
  const now = audioContext.currentTime + 0.01;
  if (isCorrect) {
    playTone(659.25, 0.16, { when: now, level: 0.20, type: 'sine' });
    playTone(880.00, 0.22, { when: now + 0.12, level: 0.17, type: 'sine' });
  } else {
    playTone(220.00, 0.24, { when: now, level: 0.15, type: 'triangle', endFrequency: 165.00 });
    playTone(155.56, 0.28, { when: now + 0.13, level: 0.12, type: 'sawtooth', endFrequency: 130.81 });
  }
}
function playResultSound(correctCount) {
  if (!soundPrefs.enabled || !audioUnlocked) return;
  const percentage = Math.round(correctCount / TOTAL_QUESTIONS * 100);
  const now = audioContext.currentTime + 0.08;
  if (percentage < 50) {
    // Vinheta descendente e discreta: incentivo à revisão, sem tom agressivo.
    [392.00, 349.23, 311.13, 261.63].forEach((frequency, i) =>
      playTone(frequency, 0.42, { when: now + i * 0.23, level: 0.13, type: 'triangle' }));
  } else if (percentage <= 70) {
    // Pequena fanfarra de reconhecimento (50% também entra nesta faixa).
    [[523.25, 0], [659.25, 0.18], [783.99, 0.38], [659.25, 0.62]].forEach(([frequency, delay]) =>
      playTone(frequency, 0.30, { when: now + delay, level: 0.15, type: 'sine' }));
    playTone(523.25, 0.65, { when: now + 0.64, level: 0.09, type: 'triangle' });
  } else {
    // Vinheta festiva com arpejo ascendente e acorde final.
    [[523.25, 0], [659.25, 0.12], [783.99, 0.24], [1046.50, 0.36],
     [783.99, 0.58], [1046.50, 0.72], [1318.51, 0.88]].forEach(([frequency, delay]) =>
      playTone(frequency, 0.34, { when: now + delay, level: 0.17, type: 'sine' }));
    [523.25, 659.25, 783.99].forEach(frequency =>
      playTone(frequency, 0.95, { when: now + 1.10, level: 0.055, type: 'triangle' }));
  }
}

function safeRead(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (_) { return fallback; }
}
function safeWrite(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (_) { showToast('Não foi possível salvar os dados neste aparelho.'); return false; }
}
function loadProfile() { return safeRead(STORAGE.profile, { name: '', registration: '' }); }
function loadCurrentAttempt() { return safeRead(STORAGE.current, null); }
function loadHistory() { return safeRead(STORAGE.history, []); }

const state = {
  view: 'home',
  profile: loadProfile(),
  attempt: loadCurrentAttempt(),
  result: null,
  questionIndex: 0
};
if (state.attempt && Number.isInteger(state.attempt.currentIndex)) {
  state.questionIndex = Math.max(0, Math.min(state.attempt.currentIndex, TOTAL_QUESTIONS - 1));
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}
function shuffle(array) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function randomInt(max) {
  if (window.crypto && window.crypto.getRandomValues) {
    const range = 0x100000000;
    const limit = Math.floor(range / max) * max;
    const sample = new Uint32Array(1);
    do { window.crypto.getRandomValues(sample); } while (sample[0] >= limit);
    return sample[0] % max;
  }
  return Math.floor(Math.random() * max);
}
function formatDate(value) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value));
}
function formatDuration(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const minutes = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
function formatScore(value) { return Number(value || 0).toFixed(2).replace('.', ','); }
function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastElement.classList.remove('show'), 2600);
}
function persistAttempt() {
  if (state.attempt) {
    state.attempt.currentIndex = state.questionIndex;
    safeWrite(STORAGE.current, state.attempt);
  }
}
function clearAttempt() {
  state.attempt = null;
  try { localStorage.removeItem(STORAGE.current); } catch (_) {}
}
function statusConnection() {
  const badge = document.getElementById('connectionBadge');
  if (!badge) return;
  const online = navigator.onLine;
  badge.classList.toggle('offline', !online);
  badge.querySelector('span').textContent = online ? 'Online' : 'Offline';
}

function createAttempt(profile) {
  // Primeiro sorteia 20 IDs distintos entre os 100; depois embaralha cada conjunto de alternativas.
  const selected = shuffle(QUESTION_BANK).slice(0, TOTAL_QUESTIONS);
  const questions = selected.map(question => ({
    id: question.id,
    area: question.area,
    areaName: AREAS[question.area],
    question: question.question,
    explanation: question.explanation,
    options: shuffle(question.options.map((text, index) => ({ text, correct: index === question.correct }))),
    answer: null
  }));
  const startedAt = Date.now();
  state.profile = profile;
  state.attempt = {
    id: `EDMS-${startedAt}-${randomInt(100000)}`,
    profile,
    startedAt,
    deadlineAt: startedAt + DURATION_MS,
    currentIndex: 0,
    questions
  };
  state.questionIndex = 0;
  safeWrite(STORAGE.profile, profile);
  persistAttempt();
  state.view = 'exam';
  render();
}

function getAnsweredCount() {
  return state.attempt.questions.filter(q => q.answer !== null && q.answer !== undefined).length;
}
function remainingMs() { return Math.max(0, state.attempt.deadlineAt - Date.now()); }
function updateTimer() {
  if (!state.attempt || state.view !== 'exam') return;
  const ms = remainingMs();
  const timer = document.getElementById('examTimer');
  if (timer) {
    const seconds = Math.ceil(ms / 1000);
    timer.textContent = formatDuration(seconds);
    timer.classList.toggle('warning', ms < 10 * 60 * 1000 && ms >= 5 * 60 * 1000);
    timer.classList.toggle('danger', ms < 5 * 60 * 1000);
  }
  if (ms <= 0) finishAttempt(true);
}
function startTimer() {
  clearInterval(timerInterval);
  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);
}

function buildResults(attempt, expired) {
  const endedAt = Date.now();
  const questions = attempt.questions.map(q => {
    const correctIndex = q.options.findIndex(option => option.correct);
    const answered = q.answer !== null && q.answer !== undefined;
    const correct = answered && q.options[q.answer] && q.options[q.answer].correct;
    return {
      id: q.id,
      area: q.area,
      areaName: q.areaName,
      question: q.question,
      explanation: q.explanation,
      options: q.options,
      answer: answered ? q.answer : null,
      correctIndex,
      answered,
      correct: Boolean(correct)
    };
  });
  const correctCount = questions.filter(q => q.correct).length;
  const answeredCount = questions.filter(q => q.answered).length;
  const blankCount = TOTAL_QUESTIONS - answeredCount;
  const elapsedSeconds = Math.min(3600, Math.max(0, Math.floor((endedAt - attempt.startedAt) / 1000)));
  const areaStats = AREAS.map((name, area) => {
    const subset = questions.filter(q => q.area === area);
    return { area, name, total: subset.length, correct: subset.filter(q => q.correct).length };
  });
  return {
    id: attempt.id,
    name: attempt.profile.name,
    registration: attempt.profile.registration || '',
    startedAt: attempt.startedAt,
    completedAt: endedAt,
    elapsedSeconds,
    expired: Boolean(expired),
    total: TOTAL_QUESTIONS,
    answeredCount,
    blankCount,
    correctCount,
    wrongCount: answeredCount - correctCount,
    score: correctCount * QUESTION_VALUE,
    questions,
    areaStats
  };
}
function finishAttempt(expired = false) {
  if (!state.attempt || state.view !== 'exam') return;
  clearInterval(timerInterval);
  const result = buildResults(state.attempt, expired);
  const history = loadHistory();
  history.unshift(result);
  safeWrite(STORAGE.history, history.slice(0, 60));
  clearAttempt();
  state.result = result;
  state.view = 'result';
  render();
  playResultSound(result.correctCount);
  if (expired) showToast('Tempo encerrado. A prova foi finalizada automaticamente.');
}

function renderHome() {
  const draft = state.attempt;
  const profile = state.profile || { name: '', registration: '' };
  root.innerHTML = `
    <section class="hero">
      <div class="eyebrow">UFRPE · UAEADTec · Licenciatura em Computação</div>
      <h1>ED <span>MASTER</span><br>SUPREME</h1>
      <p>Seu ambiente de treinamento em Estrutura de Dados. Pratique, acompanhe seu desempenho e revise as justificativas de cada questão.</p>
      <div class="hero-stats">
        <div class="stat-chip"><strong>100</strong><small>questões no banco</small></div>
        <div class="stat-chip"><strong>20</strong><small>questões por tentativa</small></div>
        <div class="stat-chip"><strong>10,00</strong><small>nota máxima</small></div>
        <div class="stat-chip"><strong>60 min</strong><small>tempo de prova</small></div>
      </div>
    </section>
    <section class="panel sound-settings" aria-label="Configurações de áudio">
      <div>
        <div class="eyebrow">Experiência sonora</div>
        <h2>Trilha de abertura e efeitos</h2>
        <p>A música ambiente acompanha o menu inicial. Os efeitos sinalizam respostas e o resultado da avaliação.</p>
      </div>
      <div class="sound-volume">
        <label for="soundVolume"><span>Volume geral</span><strong id="soundVolumeValue">${Math.round((soundPrefs.volume ?? 0.28) * 100)}%</strong></label>
        <input id="soundVolume" type="range" min="0" max="100" step="5" value="${Math.round((soundPrefs.volume ?? 0.28) * 100)}" aria-label="Volume dos sons">
      </div>
      <p class="sound-hint">Toque em <strong>♫ Ativar som</strong> no alto da tela para liberar o áudio. Por segurança, navegadores móveis exigem uma interação antes de iniciar música. A trilha para automaticamente quando a prova começa.</p>
    </section>
    <div class="home-grid">
      <section class="panel">
        <div class="eyebrow">Identificação do participante</div>
        <h2>Vamos começar?</h2>
        <p class="panel-lead">Informe seu nome. A matrícula é opcional e serve apenas para identificar os relatórios salvos neste aparelho.</p>
        <form id="profileForm">
          <div class="field"><label for="studentName">Nome completo *</label><input id="studentName" name="studentName" maxlength="120" required autocomplete="name" placeholder="Digite seu nome" value="${escapeHTML(profile.name)}"></div>
          <div class="field"><label for="studentRegistration">Matrícula (opcional)</label><input id="studentRegistration" name="studentRegistration" maxlength="50" placeholder="Número de matrícula" value="${escapeHTML(profile.registration || '')}"></div>
          <button class="btn btn-primary btn-block" type="submit">INICIAR NOVO SIMULADO <span aria-hidden="true">→</span></button>
        </form>
        ${draft ? `<div class="resume-box"><strong>Você tem uma tentativa em andamento</strong><p>${escapeHTML(draft.profile.name)} · ${getAnsweredCount()} de 20 respondidas · o tempo continua contando.</p><div class="button-row"><button class="btn btn-secondary" data-action="resume">Retomar prova</button><button class="btn btn-ghost" data-action="discard-draft">Descartar</button></div></div>` : ''}
      </section>
      <section class="panel">
        <div class="eyebrow">Central de estudos</div>
        <h2>Área do aluno</h2>
        <p class="panel-lead">Consulte seu histórico e as regras do simulador.</p>
        <div class="menu-stack">
          <button class="menu-tile" data-action="history"><span><strong>Meu desempenho</strong><small>Histórico de tentativas e notas</small></span><b class="tile-arrow">›</b></button>
          <button class="menu-tile" data-action="instructions"><span><strong>Instruções do simulado</strong><small>Regras, sorteio e critérios de avaliação</small></span><b class="tile-arrow">›</b></button>
        </div>
        <div class="small-note" style="margin-top:18px">As tentativas e os dados de identificação ficam armazenados localmente neste navegador. Nenhum resultado é enviado automaticamente para a internet.</div>
      </section>
    </div>`;
}

function renderExam() {
  const attempt = state.attempt;
  if (!attempt) { state.view = 'home'; render(); return; }
  const index = state.questionIndex;
  const q = attempt.questions[index];
  const answered = getAnsweredCount();
  const percent = Math.round(answered / TOTAL_QUESTIONS * 100);
  const current = index + 1;
  const optionsHTML = q.options.map((option, i) => `
    <button class="option ${q.answer === i ? 'selected' : ''}" data-action="answer" data-option="${i}" aria-pressed="${q.answer === i}">
      <span class="option-letter">${'ABCD'[i]}</span><span>${escapeHTML(option.text)}</span>
    </button>`).join('');
  const numbers = attempt.questions.map((item, i) => `
    <button class="number-button ${item.answer !== null && item.answer !== undefined ? 'answered' : ''} ${i === index ? 'current' : ''}" data-action="go-question" data-index="${i}" aria-label="Ir para a questão ${i + 1}">${i + 1}</button>`).join('');
  root.innerHTML = `
    <div class="section-head"><div><div class="eyebrow">Avaliação em andamento</div><h1>Simulado de Estrutura de Dados</h1><p>Responda com atenção. Você pode navegar entre as questões antes de finalizar.</p></div><button class="btn btn-ghost" data-action="exit-exam">Sair da prova</button></div>
    <section class="panel exam-top">
      <div><div class="exam-student">Participante: <strong>${escapeHTML(attempt.profile.name)}</strong></div>
        <div class="progress-wrap"><div class="progress-meta"><span>Progresso: ${answered} de 20 respondidas</span><span>${percent}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div></div>
      </div>
      <div class="timer" id="examTimer" aria-label="Tempo restante">60:00</div>
    </section>
    <section class="panel question-card">
      <div class="question-kicker"><span class="question-number">QUESTÃO ${String(current).padStart(2, '0')} / 20</span><span class="area-tag">${escapeHTML(q.areaName)}</span></div>
      <h2 class="question-text">${escapeHTML(q.question)}</h2>
      <div class="options">${optionsHTML}</div>
      <div class="question-actions">
        <button class="btn btn-ghost" data-action="clear-answer">Deixar em branco</button>
        <div class="question-nav">
          <button class="btn btn-secondary" data-action="previous" ${index === 0 ? 'disabled' : ''}>← Anterior</button>
          ${index < TOTAL_QUESTIONS - 1
            ? `<button class="btn btn-primary" data-action="next">Próxima →</button>`
            : `<button class="btn btn-primary" data-action="finish">Finalizar prova</button>`}
        </div>
      </div>
    </section>
    <section class="panel navigator">
      <div class="navigator-title"><span>NAVEGAÇÃO RÁPIDA</span><span><span style="color:var(--green)">●</span> Respondida　 <span style="color:var(--cyan)">●</span> Atual</span></div>
      <div class="number-grid">${numbers}</div>
    </section>`;
  startTimer();
}

function renderResult() {
  const r = state.result;
  if (!r) { state.view = 'home'; render(); return; }
  const angle = (r.score / MAX_SCORE) * 100;
  const performance = r.score >= 9 ? 'Excelente desempenho!' : r.score >= 7 ? 'Muito bom! Continue assim.' : r.score >= 5 ? 'Bom resultado. Revise os pontos de atenção.' : 'Continue praticando. A revisão comentada ajudará.';
  const areasHTML = r.areaStats.map(a => {
    const pct = a.total ? Math.round(a.correct / a.total * 100) : 0;
    return `<div class="area-row"><strong>${escapeHTML(a.name)}</strong><span>${a.correct}/${a.total || 0}</span><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
  }).join('');
  const reviews = r.questions.map((q, i) => {
    const status = q.correct ? 'correct' : q.answered ? 'wrong' : 'blank';
    const label = q.correct ? 'ACERTO' : q.answered ? 'ERRO' : 'EM BRANCO';
    const options = q.options.map((op, j) => {
      const cls = op.correct ? 'is-correct' : (q.answer === j ? 'is-selected-wrong' : '');
      const suffix = op.correct ? ' · Resposta correta' : q.answer === j ? ' · Sua resposta' : '';
      return `<div class="review-option ${cls}">${'ABCD'[j]}) ${escapeHTML(op.text)}${suffix}</div>`;
    }).join('');
    return `<article class="review-item ${status}">
      <div class="review-title"><strong>QUESTÃO ${String(i + 1).padStart(2, '0')} · BANCO #${q.id}</strong><span class="status-label ${status}">${label}</span></div>
      <div class="small-note" style="margin-bottom:7px">${escapeHTML(q.areaName)}</div>
      <div class="review-question">${escapeHTML(q.question)}</div>
      <div class="review-options">${options}</div>
      ${!q.correct ? `<div class="explanation"><strong>Feedback:</strong> ${q.answered ? 'Sua alternativa não corresponde ao gabarito.' : 'Questão não respondida.'} <strong>Justificativa:</strong> ${escapeHTML(q.explanation)}</div>` : `<div class="explanation">Resposta correta. ${escapeHTML(q.explanation)}</div>`}
    </article>`;
  }).join('');
  root.innerHTML = `
    <section class="panel result-hero">
      <div class="eyebrow">Resultado da avaliação</div>
      <div class="score-ring" style="--score-angle:${angle}%"><strong>${formatScore(r.score)}</strong><small>DE 10,00</small></div>
      <h1 style="font-size:25px;margin-bottom:7px">${escapeHTML(r.name)}</h1>
      <p style="color:var(--muted);font-size:12px;margin-bottom:0">${performance}</p>
      <div class="result-metrics">
        <div class="metric good"><strong>${r.correctCount}</strong><small>Acertos</small></div>
        <div class="metric bad"><strong>${r.wrongCount}</strong><small>Erros</small></div>
        <div class="metric blank"><strong>${r.blankCount}</strong><small>Em branco</small></div>
        <div class="metric"><strong>${formatDuration(r.elapsedSeconds)}</strong><small>Tempo utilizado</small></div>
      </div>
      ${r.expired ? '<p style="color:var(--amber);font-size:11px;margin:15px 0 0">Tempo esgotado: a prova foi encerrada automaticamente.</p>' : ''}
    </section>
    <div class="button-row" style="margin:14px 0"><button class="btn btn-primary" data-action="download-report">↓ Baixar relatório TXT</button><button class="btn btn-secondary" data-action="new-attempt">Novo simulado</button><button class="btn btn-ghost" data-action="home">Menu principal</button></div>
    <div class="result-layout">
      <section class="panel"><div class="eyebrow">Análise de desempenho</div><h2>Resultado por área</h2><p class="panel-lead">Percentual de acertos nas questões sorteadas de cada conteúdo.</p><div class="area-list">${areasHTML}</div></section>
      <section class="panel"><div class="eyebrow">Desempenho geral</div><h2>Resumo da tentativa</h2><p class="panel-lead">${r.answeredCount} questões respondidas de um total de 20.</p>
        <div class="area-list">
          <div class="area-row"><strong>Percentual de acertos na prova</strong><span>${Math.round(r.correctCount / TOTAL_QUESTIONS * 100)}%</span><div class="progress-track"><div class="progress-fill" style="width:${r.correctCount / TOTAL_QUESTIONS * 100}%"></div></div></div>
          <div class="area-row"><strong>Data da tentativa</strong><span>${formatDate(r.completedAt)}</span></div>
          <div class="area-row"><strong>Identificação</strong><span>${escapeHTML(r.registration || 'Não informada')}</span></div>
          <div class="area-row"><strong>Valor por questão</strong><span>0,50 ponto</span></div>
        </div>
      </section>
    </div>
    <section class="panel" style="margin-top:14px"><div class="eyebrow">Gabarito comentado</div><h2>Correção das 20 questões</h2><p class="panel-lead">Confira sua resposta, a alternativa correta e o comentário explicativo de cada questão.</p><div class="review-list">${reviews}</div></section>`;
}

function renderHistory() {
  const history = loadHistory();
  const html = history.length ? history.map(r => `
    <article class="history-card"><div><strong>${escapeHTML(r.name)}</strong><small>${formatDate(r.completedAt)} · ${r.correctCount}/20 acertos · ${r.elapsedSeconds ? formatDuration(r.elapsedSeconds) : '—'}</small></div><div style="display:flex;align-items:center;gap:12px"><span class="history-score">${formatScore(r.score)}</span><button class="btn btn-secondary" data-action="open-history-result" data-id="${escapeHTML(r.id)}">Ver relatório</button></div></article>`).join('') : '<div class="empty-state"><strong>Nenhuma tentativa registrada</strong>Depois de concluir seu primeiro simulado, os resultados aparecerão aqui.</div>';
  root.innerHTML = `<div class="section-head"><div><div class="eyebrow">Área do aluno</div><h1>Meu desempenho</h1><p>Histórico armazenado somente neste aparelho.</p></div><button class="btn btn-ghost" data-action="home">← Voltar</button></div>
    <section class="panel"><div class="section-head"><div><h2>Histórico de tentativas</h2><p>${history.length} registro(s) encontrado(s).</p></div>${history.length ? '<button class="btn btn-danger" data-action="clear-history">Apagar histórico</button>' : ''}</div><div class="history-list">${html}</div></section>`;
}

function renderInstructions() {
  root.innerHTML = `<div class="section-head"><div><div class="eyebrow">Guia rápido</div><h1>Instruções do simulado</h1><p>Conheça as regras antes de iniciar sua tentativa.</p></div><button class="btn btn-ghost" data-action="home">← Voltar</button></div>
    <section class="panel"><div class="instructions-grid">
      <div class="instruction"><strong>01 · Banco de questões</strong><p>O banco contém 100 questões distribuídas em 11 áreas da disciplina. Cada tentativa seleciona 20 questões distintas, sem repetição dentro da mesma prova.</p></div>
      <div class="instruction"><strong>02 · Alternativas aleatórias</strong><p>As quatro alternativas de cada questão são embaralhadas independentemente. O gabarito acompanha o texto da alternativa correta, que pode ocupar uma letra diferente em outra tentativa.</p></div>
      <div class="instruction"><strong>03 · Pontuação</strong><p>Cada resposta correta vale 0,50 ponto. São 20 questões e a nota máxima é 10,00. Respostas erradas ou em branco não pontuam.</p></div>
      <div class="instruction"><strong>04 · Tempo de prova</strong><p>O tempo limite é de 60 minutos. Quando o cronômetro chega a zero, a tentativa é encerrada automaticamente.</p></div>
      <div class="instruction"><strong>05 · Navegação</strong><p>Você pode avançar, voltar e usar o quadro numerado para navegar. Também pode deixar uma questão em branco e retornar a ela antes de finalizar.</p></div>
      <div class="instruction"><strong>06 · Salvamento local</strong><p>As respostas da tentativa em andamento são guardadas no navegador. Caso feche o aplicativo, poderá retomá-la enquanto o prazo não tiver terminado.</p></div>
      <div class="instruction"><strong>07 · Relatório final</strong><p>Ao finalizar, veja a nota, acertos, erros, questões em branco, desempenho por área e correção comentada com justificativas.</p></div>
      <div class="instruction"><strong>08 · Privacidade</strong><p>Nome, matrícula e histórico permanecem no armazenamento local deste navegador. Para transferir relatórios, use o botão de baixar TXT.</p></div>
      <div class="instruction"><strong>09 · Efeitos sonoros</strong><p>Ative o botão de som no cabeçalho. A trilha toca no menu inicial e para ao iniciar ou retomar a prova. Respostas corretas e incorretas recebem sinais distintos; o relatório final recebe uma vinheta conforme o desempenho. O volume pode ser ajustado no menu.</p></div>
    </div><p class="small-note" style="margin-top:18px">Faixas do resultado: abaixo de 50% – vinheta de revisão; de 50% a 70% – parabéns moderado; acima de 70% – celebração. O valor de exatamente 50% foi incluído na faixa intermediária para não deixar uma nota sem classificação. Dica: abra e instale o aplicativo enquanto estiver conectado à internet. Depois que os arquivos forem armazenados em cache, o simulado poderá ser aberto offline.</p></section>`;
}

function render() {
  clearInterval(timerInterval);
  statusConnection();
  if (state.view !== 'exam') {
    if (state.view === 'home') renderHome();
    else if (state.view === 'result') renderResult();
    else if (state.view === 'history') renderHistory();
    else if (state.view === 'instructions') renderInstructions();
  } else {
    renderExam();
  }
  updateSoundUI();
  if (state.view === 'home') startOpeningMusic();
  else stopOpeningMusic();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function downloadReport(r) {
  const lines = [
    'ED MASTER SUPREME - SIMULADO DE ESTRUTURA DE DADOS',
    'UFRPE / UAEADTec - Licenciatura em Computação',
    '='.repeat(68),
    `Aluno: ${r.name}`,
    `Matrícula: ${r.registration || 'Não informada'}`,
    `Data: ${formatDate(r.completedAt)}`,
    `Tempo utilizado: ${formatDuration(r.elapsedSeconds)}`,
    `Nota: ${formatScore(r.score)} / 10,00`,
    `Acertos: ${r.correctCount} | Erros: ${r.wrongCount} | Em branco: ${r.blankCount}`,
    `Percentual de acertos: ${Math.round(r.correctCount / TOTAL_QUESTIONS * 100)}%`,
    '='.repeat(68), '', 'DESEMPENHO POR ÁREA'
  ];
  r.areaStats.forEach(a => lines.push(`${a.name}: ${a.correct}/${a.total} acertos`));
  lines.push('', '='.repeat(68), 'GABARITO COMENTADO', '='.repeat(68));
  r.questions.forEach((q, i) => {
    const chosen = q.answered ? `${'ABCD'[q.answer]}) ${q.options[q.answer].text}` : 'Em branco';
    const correct = `${'ABCD'[q.correctIndex]}) ${q.options[q.correctIndex].text}`;
    lines.push('', `QUESTÃO ${i + 1} - BANCO #${q.id}`, q.question, `Sua resposta: ${chosen}`, `Resposta correta: ${correct}`, `Resultado: ${q.correct ? 'ACERTO' : q.answered ? 'ERRO' : 'EM BRANCO'}`, `Comentário: ${q.explanation}`);
  });
  lines.push('', '='.repeat(68), 'Fim do relatório. Bons estudos!');
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Relatorio_ED_Master_Supreme_${(r.name || 'aluno').replace(/[^\p{L}\p{N}-]+/gu, '_')}_${new Date(r.completedAt).toISOString().slice(0,10)}.txt`;
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  showToast('Relatório TXT preparado para salvar.');
}

root.addEventListener('submit', event => {
  if (event.target.id !== 'profileForm') return;
  event.preventDefault();
  const name = document.getElementById('studentName').value.trim();
  const registration = document.getElementById('studentRegistration').value.trim();
  if (!name) { showToast('Informe o nome do aluno para iniciar.'); return; }
  createAttempt({ name, registration });
});

root.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const action = control.dataset.action;
  if (action === 'answer' && state.view === 'exam') {
    const selected = Number(control.dataset.option);
    if (selected >= 0 && selected < 4) {
      const currentQuestion = state.attempt.questions[state.questionIndex];
      if (currentQuestion.answer !== selected) {
        playAnswerSound(Boolean(currentQuestion.options[selected].correct));
      }
      currentQuestion.answer = selected;
      persistAttempt(); render();
    }
  } else if (action === 'clear-answer' && state.view === 'exam') {
    state.attempt.questions[state.questionIndex].answer = null; persistAttempt(); render();
  } else if (action === 'previous' && state.view === 'exam' && state.questionIndex > 0) {
    state.questionIndex--; persistAttempt(); render();
  } else if (action === 'next' && state.view === 'exam' && state.questionIndex < TOTAL_QUESTIONS - 1) {
    state.questionIndex++; persistAttempt(); render();
  } else if (action === 'go-question' && state.view === 'exam') {
    const idx = Number(control.dataset.index);
    if (idx >= 0 && idx < TOTAL_QUESTIONS) { state.questionIndex = idx; persistAttempt(); render(); }
  } else if (action === 'finish' && state.view === 'exam') {
    const unanswered = TOTAL_QUESTIONS - getAnsweredCount();
    const message = unanswered ? `Você ainda tem ${unanswered} questão(ões) sem resposta. Deseja finalizar mesmo assim?` : 'Deseja finalizar a prova e gerar seu resultado?';
    if (window.confirm(message)) finishAttempt(false);
  } else if (action === 'exit-exam' && state.view === 'exam') {
    if (window.confirm('A tentativa ficará salva para você retomar depois. Deseja voltar ao menu?')) { state.view = 'home'; render(); }
  } else if (action === 'resume') {
    if (state.attempt) {
      if (remainingMs() <= 0) { state.view = 'exam'; finishAttempt(true); }
      else { state.view = 'exam'; state.questionIndex = state.attempt.currentIndex || 0; render(); }
    }
  } else if (action === 'discard-draft') {
    if (window.confirm('Deseja descartar a tentativa em andamento? As respostas não poderão ser recuperadas.')) { clearAttempt(); render(); showToast('Tentativa descartada.'); }
  } else if (action === 'history') { state.view = 'history'; render(); }
  else if (action === 'instructions') { state.view = 'instructions'; render(); }
  else if (action === 'home') { state.view = 'home'; state.result = null; render(); }
  else if (action === 'new-attempt') {
    const profile = { name: state.result.name, registration: state.result.registration };
    state.result = null; createAttempt(profile);
  } else if (action === 'download-report' && state.result) downloadReport(state.result);
  else if (action === 'open-history-result') {
    const item = loadHistory().find(r => r.id === control.dataset.id);
    if (item) { state.result = item; state.view = 'result'; render(); }
  } else if (action === 'clear-history') {
    if (window.confirm('Apagar todos os relatórios salvos neste aparelho?')) { safeWrite(STORAGE.history, []); render(); showToast('Histórico apagado.'); }
  }
});

if (soundButton) {
  soundButton.addEventListener('click', async () => {
    // A primeira interação apenas desbloqueia o áudio e ativa a preferência.
    // Interações seguintes alternam entre som ligado e desligado.
    if (!audioUnlocked) {
      soundPrefs.enabled = true;
      const unlocked = await unlockAudio();
      if (!unlocked) {
        showToast('Este navegador não disponibilizou o áudio. Verifique as permissões de som.');
        return;
      }
      saveSoundPrefs();
      updateSoundUI();
      if (state.view === 'home') startOpeningMusic();
      showToast('Trilha sonora e efeitos ativados.');
      return;
    }
    soundPrefs.enabled = !soundPrefs.enabled;
    saveSoundPrefs();
    if (soundPrefs.enabled) {
      if (state.view === 'home') startOpeningMusic();
      showToast('Sons ativados.');
    } else {
      stopOpeningMusic();
      showToast('Sons desativados.');
    }
    updateSoundUI();
  });
}

root.addEventListener('input', event => {
  if (event.target.id === 'soundVolume') {
    soundPrefs.volume = Math.max(0, Math.min(1, Number(event.target.value) / 100));
    if (masterGain && audioContext) {
      masterGain.gain.setTargetAtTime(soundPrefs.volume, audioContext.currentTime, 0.04);
    }
    const value = document.getElementById('soundVolumeValue');
    if (value) value.textContent = `${Math.round(soundPrefs.volume * 100)}%`;
    saveSoundPrefs();
  }
});

installButton.addEventListener('click', async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
  } else {
    showToast('No Chrome do Android, abra o menu ⋮ e escolha “Instalar app” ou “Adicionar à tela inicial”.');
  }
});
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault(); deferredInstallPrompt = event; installButton.hidden = false;
});
window.addEventListener('appinstalled', () => { installButton.hidden = true; showToast('ED Master Supreme instalado!'); });
window.addEventListener('online', statusConnection);
window.addEventListener('offline', statusConnection);
document.addEventListener('visibilitychange', () => { if (!document.hidden && state.view === 'exam') updateTimer(); });

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => showToast('Modo offline não pôde ser ativado neste endereço. Use HTTPS para instalar a PWA.'));
  });
}

render();
