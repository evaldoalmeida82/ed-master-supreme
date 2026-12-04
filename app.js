/* ED Master Supreme - PWA offline-first
   Banco transcrito do simulado C MASTER_SUPREME_100.c.
   Questao e alternativa correta permanecem vinculadas pelo campo `correct`.
*/
'use strict';

const QUESTION_BANK = [{"area":0,"question":"Em Computação, o que melhor caracteriza um algoritmo?","options":["Uma sequência finita e ordenada de passos para resolver um problema","Um equipamento físico que executa instruções","Uma linguagem de programação específica","Um conjunto de dados sem operações"],"correct":0,"explanation":"Um algoritmo descreve passos precisos e finitos para resolver uma tarefa ou problema.","id":1},{"area":0,"question":"A palavra algoritmo tem origem histórica associada ao nome de qual matemático?","options":["Alan Turing","Al-Khwarizmi","Euclides de Alexandria","Ada Lovelace"],"correct":1,"explanation":"O termo algoritmo está historicamente associado a Al-Khwarizmi, matemático persa cujo nome foi latinizado na tradição medieval.","id":2},{"area":0,"question":"Qual afirmação diferencia corretamente algoritmo e programa?","options":["Algoritmo é sempre escrito em C; programa é sempre escrito em Java","Algoritmo é abstrato e descreve a lógica; programa é uma implementação em linguagem de programação","Programa é independente de linguagem; algoritmo depende de compilador","Os dois conceitos são sinônimos em qualquer contexto"],"correct":1,"explanation":"O algoritmo expressa a solução em termos lógicos; o programa concretiza essa solução em uma linguagem executável.","id":3},{"area":0,"question":"O algoritmo de Euclides estudado no Volume 1 é utilizado para calcular:","options":["O menor caminho em um grafo","A ordenação crescente de um vetor","O máximo divisor comum (MDC) de dois inteiros","A altura de uma árvore binária"],"correct":2,"explanation":"O algoritmo de Euclides calcula o MDC por meio de divisões sucessivas e restos.","id":4},{"area":0,"question":"Na linguagem didática Portucal, estudada no material, qual é a finalidade principal?","options":["Representar algoritmos de forma simples, sem exigir uma linguagem de programação real","Substituir o sistema operacional do computador","Compilar diretamente programas para microcontroladores","Criar somente páginas para a Internet"],"correct":0,"explanation":"Portucal é uma linguagem didática/pseudocódigo usada para concentrar a atenção na lógica dos algoritmos.","id":5},{"area":0,"question":"Por que um algoritmo pode ser descrito sem depender de um computador específico?","options":["Porque algoritmos não possuem passos definidos","Porque a ideia do algoritmo é abstrata e pode ser implementada em diferentes máquinas e linguagens","Porque todo algoritmo executa automaticamente sem programa","Porque algoritmos utilizam apenas números inteiros"],"correct":1,"explanation":"O algoritmo descreve a solução de forma abstrata; sua implementação pode variar conforme a linguagem e a máquina.","id":6},{"area":0,"question":"Qual característica é desejável para que um algoritmo seja considerado bem especificado?","options":["Instruções ambíguas que permitam várias interpretações","Passos claros, ordenados e suficientemente precisos","Ausência de condição de encerramento","Dependência de uma única pessoa para ser executado"],"correct":1,"explanation":"A precisão dos passos reduz ambiguidades e permite compreender e executar o procedimento de maneira consistente.","id":7},{"area":0,"question":"No desenvolvimento de uma solução computacional, qual deve ser a preocupação inicial antes da codificação?","options":["Escolher a cor da interface","Compreender o problema e estruturar logicamente uma solução","Digitar o maior número possível de linhas de código","Selecionar o compilador sem analisar a tarefa"],"correct":1,"explanation":"A compreensão do problema e a elaboração da lógica antecedem a implementação em uma linguagem.","id":8},{"area":0,"question":"O estudo histórico apresentado no Volume 1 mostra que a ideia de algoritmos:","options":["Surgiu somente depois da criação dos computadores pessoais","Está ligada a procedimentos de cálculo muito anteriores aos computadores modernos","Foi criada exclusivamente para redes sociais","Não possui relação com a Matemática"],"correct":1,"explanation":"Procedimentos algorítmicos já eram utilizados na Antiguidade; sua formalização foi fundamental para a Computação moderna.","id":9},{"area":1,"question":"O que caracteriza uma função recursiva?","options":["Uma função que chama a si mesma, direta ou indiretamente","Uma função que nunca recebe parâmetros","Uma função que só pode manipular matrizes","Uma função que executa exatamente uma instrução"],"correct":0,"explanation":"Na recursividade, a função resolve partes do problema chamando novamente a si mesma.","id":10},{"area":1,"question":"Qual elemento define a condição de parada de um algoritmo recursivo?","options":["Uma variável global","O caso-base","Um ponteiro para NULL em qualquer situação","Uma instrução de impressão"],"correct":1,"explanation":"O caso-base é a situação simples em que a função retorna sem realizar outra chamada recursiva.","id":11},{"area":1,"question":"O que pode acontecer quando uma função recursiva não possui um caso-base alcançável?","options":["A função sempre termina na primeira chamada","As chamadas podem continuar até ocorrer esgotamento da pilha de execução","O compilador transforma a função em vetor","A memória dinâmica é liberada automaticamente"],"correct":1,"explanation":"Sem uma condição de parada adequada, as chamadas podem se acumular e provocar estouro da pilha.","id":12},{"area":1,"question":"Qual recurso do ambiente de execução registra as chamadas de funções, inclusive chamadas recursivas?","options":["A pilha de chamadas (call stack)","A tabela hash do sistema","A fila circular de impressão","A matriz de adjacência"],"correct":0,"explanation":"Cada chamada de função utiliza um registro na pilha de chamadas, com parâmetros e variáveis locais.","id":13},{"area":1,"question":"Qual é uma diferença geral entre uma solução iterativa e uma recursiva?","options":["A iterativa usa repetição; a recursiva utiliza chamadas de função para subproblemas","A iterativa não pode utilizar variáveis","A recursiva não possui condição de parada","A recursiva sempre utiliza menos memória"],"correct":0,"explanation":"A iteração costuma usar estruturas de repetição; a recursão expressa a solução por chamadas a si mesma.","id":14},{"area":1,"question":"Na análise de algoritmos, a notação Big O descreve principalmente:","options":["O nome do programador que escreveu o código","O crescimento do custo de tempo ou espaço em função do tamanho da entrada","A quantidade exata de caracteres do programa","A frequência do processador em GHz"],"correct":1,"explanation":"Big O representa uma ordem de crescimento assintótico, permitindo comparar algoritmos conforme a entrada aumenta.","id":15},{"area":1,"question":"Um algoritmo que percorre uma vez todos os n elementos de um vetor tende a ter complexidade:","options":["O(1)","O(log n)","O(n)","O(n^2)"],"correct":2,"explanation":"Uma passagem proporcional a n elementos caracteriza tempo linear, O(n).","id":16},{"area":1,"question":"Dois laços aninhados, cada um realizando aproximadamente n iterações, tendem a produzir complexidade:","options":["O(1)","O(log n)","O(n)","O(n^2)"],"correct":3,"explanation":"A multiplicação de n iterações externas por n internas resulta em aproximadamente n ao quadrado operações.","id":17},{"area":1,"question":"Por que a análise assintótica é útil ao comparar algoritmos?","options":["Porque permite avaliar o crescimento do custo sem depender de um computador específico","Porque determina a cor da saída do programa","Porque elimina a necessidade de testar a corretude","Porque informa sempre o tempo exato em segundos"],"correct":0,"explanation":"A análise assintótica compara o comportamento de crescimento dos algoritmos de forma independente de detalhes de hardware.","id":18},{"area":2,"question":"Em C, um vetor é uma estrutura que normalmente armazena:","options":["Valores de tipos diferentes em qualquer posição, sem declaração","Elementos de um mesmo tipo em uma sequência indexada","Apenas endereços de funções","Somente elementos organizados em forma de árvore"],"correct":1,"explanation":"Um vetor armazena elementos de um mesmo tipo, acessados por índices.","id":19},{"area":2,"question":"Em C, considerando int v[8], quais índices são válidos?","options":["1 até 8","0 até 8","0 até 7","-1 até 6"],"correct":2,"explanation":"O primeiro índice em C é 0; para oito elementos, o último índice válido é 7.","id":20},{"area":2,"question":"Qual é uma vantagem do acesso direto a uma posição de um vetor por índice?","options":["A posição pode ser acessada em tempo constante, O(1), na implementação usual","O vetor passa a ter tamanho ilimitado","Todos os elementos são ordenados automaticamente","Não é necessário conhecer o tipo dos elementos"],"correct":0,"explanation":"O endereço de um elemento de vetor pode ser calculado diretamente a partir do índice.","id":21},{"area":2,"question":"Uma matriz bidimensional organiza seus elementos em:","options":["Pilhas e filas","Vértices e arestas","Linhas e colunas","Raízes e folhas"],"correct":2,"explanation":"A matriz bidimensional representa uma tabela de valores organizada por linhas e colunas.","id":22},{"area":2,"question":"Em C, qual expressão acessa o elemento da linha i e coluna j de uma matriz m declarada como int m[3][4]?","options":["m(i,j)","m[i][j]","m{i,j}","m[i,j]"],"correct":1,"explanation":"A notação de dois pares de colchetes acessa primeiro a linha i e depois a coluna j.","id":23},{"area":2,"question":"Qual alternativa descreve melhor a diferença entre uma variável simples e um vetor?","options":["A variável simples armazena um valor; o vetor armazena uma sequência indexada de valores do mesmo tipo","A variável simples sempre usa memória dinâmica; o vetor nunca usa memória","O vetor armazena somente caracteres","Não existe diferença entre eles"],"correct":0,"explanation":"Uma variável simples representa um valor; o vetor permite organizar vários elementos em uma estrutura indexada.","id":24},{"area":2,"question":"O que caracteriza um conjunto dinâmico de dados?","options":["Sua quantidade de elementos é necessariamente fixa desde a compilação","Pode receber inserções e remoções durante a execução","Não permite operações de busca","Armazena apenas valores booleanos"],"correct":1,"explanation":"Um conjunto dinâmico pode variar de tamanho de acordo com as operações realizadas durante a execução.","id":25},{"area":2,"question":"Em uma implementação usual de vetor, os elementos ficam armazenados:","options":["Em posições de memória contiguas","Sempre em nós independentes ligados por ponteiros","Em arquivos separados","Em vértices sem ordem"],"correct":0,"explanation":"Os elementos de um vetor ficam organizados sequencialmente em uma região contigua de memória.","id":26},{"area":3,"question":"Na busca sequencial (linear), como os elementos de um vetor são examinados?","options":["Por meio de saltos que descartam sempre metade do vetor","Um a um, até encontrar o valor ou chegar ao fim","Somente nas posições pares","Apenas depois de transformar o vetor em lista ligada"],"correct":1,"explanation":"A busca sequencial percorre os elementos em ordem, sem exigir que o vetor esteja ordenado.","id":27},{"area":3,"question":"Qual requisito é fundamental para aplicar corretamente a busca binária em um vetor?","options":["O vetor precisa estar ordenado segundo o critério de busca","O vetor precisa conter somente números negativos","O tamanho deve ser obrigatoriamente primo","Todos os valores precisam ser iguais"],"correct":0,"explanation":"A busca binária compara o valor procurado com o elemento central e elimina metade do intervalo; isso exige ordenação.","id":28},{"area":3,"question":"A cada etapa da busca binária, quando o valor procurado não é igual ao elemento central:","options":["O algoritmo examina todos os elementos novamente","O intervalo de busca é reduzido a uma das metades","O vetor é automaticamente invertido","O elemento central é removido"],"correct":1,"explanation":"A busca binária descarta a metade que não pode conter a chave e continua na outra metade.","id":29},{"area":3,"question":"Ao inserir um elemento em uma posição intermediária de um vetor cheio de elementos válidos, em geral é necessário:","options":["Deslocar elementos para a direita para abrir espaço","Apagar o primeiro e o último elementos","Converter a matriz em uma pilha","Alterar o tipo de todos os elementos"],"correct":0,"explanation":"A inserção em uma posição ocupada exige deslocar os elementos posteriores para a direita, desde que haja capacidade.","id":30},{"area":3,"question":"Ao remover um elemento de uma posição intermediária de um vetor, a operação normalmente exige:","options":["Deslocar os elementos posteriores uma posição para a esquerda","Deslocar todos os elementos para fora da memória","Duplicar o tamanho do vetor automaticamente","Trocar todos os valores por NULL"],"correct":0,"explanation":"O deslocamento para a esquerda fecha a lacuna deixada pela remoção.","id":31},{"area":3,"question":"Qual é o custo típico de uma busca sequencial no pior caso em um vetor com n elementos?","options":["O(1)","O(log n)","O(n)","O(n^2)"],"correct":2,"explanation":"No pior caso, a busca sequencial examina todos os n elementos.","id":32},{"area":3,"question":"Qual é o custo típico da busca binária em um vetor ordenado com n elementos?","options":["O(n^2)","O(log n)","O(n)","O(1) em todos os casos"],"correct":1,"explanation":"A reducao sucessiva do intervalo pela metade produz crescimento logaritmico.","id":33},{"area":3,"question":"Ao procurar um valor que não existe em um vetor usando busca sequencial, o algoritmo precisa, no pior caso:","options":["Examinar todos os elementos","Examinar apenas o primeiro elemento","Ordenar o vetor em ordem decrescente","Criar uma árvore binária"],"correct":0,"explanation":"Como o valor pode estar em qualquer posição, a busca precisa verificar todas as posições para concluir que ele não existe.","id":34},{"area":3,"question":"Em um vetor mantido em ordem crescente, qual sequência de ações é adequada para inserir um novo valor mantendo a ordenação?","options":["Inserir sempre na primeira posição, sem deslocar dados","Encontrar a posição de inserção e deslocar os elementos seguintes para a direita","Inserir no final e deixar o vetor desordenado","Remover o menor elemento antes de inserir"],"correct":1,"explanation":"É necessário localizar a posição correta e abrir espaço deslocando os elementos maiores.","id":35},{"area":4,"question":"Na ordenação por seleção (Selection Sort), em cada passagem típica o algoritmo:","options":["Seleciona o menor elemento da parte ainda não ordenada e o coloca na posição correta","Intercala duas listas ligadas sem comparações","Percorre somente os elementos pares","Insere todos os valores em uma tabela hash"],"correct":0,"explanation":"A ordenação por seleção procura o menor elemento da região não ordenada e o troca para a próxima posição.","id":36},{"area":4,"question":"Na ordenação por inserção (Insertion Sort), a parte já processada do vetor é mantida:","options":["Sempre em ordem decrescente","Ordenada, recebendo cada novo elemento em sua posição adequada","Sem qualquer ordem definida","Com todos os elementos duplicados"],"correct":1,"explanation":"O Insertion Sort amplia uma região ordenada, inserindo nela o próximo elemento.","id":37},{"area":4,"question":"Qual operação é característica do Bubble Sort (ordenação por flutuação)?","options":["Comparar elementos adjacentes e trocá-los quando estão fora da ordem desejada","Construir uma árvore de busca para cada elemento","Calcular o MDC dos elementos","Dividir sempre o vetor em três partes iguais"],"correct":0,"explanation":"O Bubble Sort compara pares adjacentes e realiza trocas, repetindo passagens pelo vetor.","id":38},{"area":4,"question":"Qual é a ideia central do Merge Sort (ordenação por intercalação)?","options":["Dividir o conjunto em partes menores, ordená-las e depois intercalar as partes ordenadas","Escolher sempre o menor elemento sem dividir o problema","Ordenar apenas o primeiro e o último valores","Aplicar uma busca linear em cada posição"],"correct":0,"explanation":"O Merge Sort segue a estratégia de divisão e conquista: divide, ordena recursivamente e combina as partes.","id":39},{"area":4,"question":"Na etapa de intercalação do Merge Sort, o que acontece?","options":["Duas sequências já ordenadas são combinadas em uma sequência ordenada","Todos os elementos são descartados","O vetor é transformado em grafo direcionado","Apenas os valores repetidos são mantidos"],"correct":0,"explanation":"A intercalação compara os primeiros elementos disponíveis das partes e monta uma sequência final ordenada.","id":40},{"area":4,"question":"Qual é a complexidade de tempo típica do Merge Sort em seus casos usuais?","options":["O(1)","O(log n)","O(n log n)","O(n^3)"],"correct":2,"explanation":"O Merge Sort divide o problema em níveis logarítmicos e realiza trabalho linear por nível, resultando em O(n log n).","id":41},{"area":4,"question":"Em uma ordenação crescente por Bubble Sort, quando os elementos adjacentes v[j] e v[j+1] devem ser trocados?","options":["Quando v[j] é menor que v[j+1]","Quando v[j] é maior que v[j+1]","Quando ambos são necessariamente iguais a zero","Nunca, pois Bubble Sort não realiza trocas"],"correct":1,"explanation":"Para ordem crescente, a troca corrige o par quando o elemento da esquerda é maior que o da direita.","id":42},{"area":4,"question":"Na ordenação por seleção, qual operação é repetida para cada posição ainda não fixada?","options":["Encontrar o menor elemento restante","Percorrer os vértices de um grafo em largura","Alocar um novo nó para cada comparação","Remover o elemento central do vetor"],"correct":0,"explanation":"A cada etapa, a seleção localiza o menor valor na parte não ordenada e o posiciona no início dessa parte.","id":43},{"area":4,"question":"Por que a ordenação por inserção pode ser conveniente quando os dados já estão quase ordenados?","options":["Porque pode realizar poucas movimentações e comparações adicionais nesse cenário","Porque não compara elementos","Porque transforma automaticamente o vetor em lista circular","Porque sempre executa em O(1)"],"correct":0,"explanation":"Com poucos deslocamentos necessários, o Insertion Sort pode ter bom desempenho em entradas pequenas ou quase ordenadas.","id":44},{"area":4,"question":"Ao comparar algoritmos de ordenação, qual critério é pertinente para estudar sua eficiência?","options":["Quantidade de comparações e movimentações em função do tamanho da entrada","Cor da tela do programa","Nome do arquivo-fonte","Quantidade de comentários no código"],"correct":0,"explanation":"Comparações, trocas e crescimento do custo ajudam a avaliar a eficiência dos algoritmos de ordenação.","id":45},{"area":5,"question":"Em C, o que um ponteiro armazena?","options":["O endereço de memória de um dado ou objeto","Obrigatoriamente o valor de uma variável float","O tamanho de um arquivo PDF","A quantidade de linhas do código-fonte"],"correct":0,"explanation":"Um ponteiro guarda um endereço de memória e permite acessar indiretamente o objeto localizado nesse endereço.","id":46},{"area":5,"question":"Qual operador em C é utilizado para obter o endereço de uma variável?","options":["*","&","%","!"],"correct":1,"explanation":"O operador & (endereço de) retorna o endereço de memória da variável.","id":47},{"area":5,"question":"Qual operador em C permite acessar o valor armazenado no endereço apontado por um ponteiro?","options":["&","*","#","%"],"correct":1,"explanation":"O operador * realiza a indireção, acessando o objeto apontado pelo ponteiro.","id":48},{"area":5,"question":"Qual função da biblioteca stdlib.h solicita um bloco de memória dinâmica?","options":["printf","malloc","strlen","fopen"],"correct":1,"explanation":"malloc solicita um bloco de memória e retorna um ponteiro para o início do bloco, ou NULL se a alocação falhar.","id":49},{"area":5,"question":"Qual função é utilizada para liberar um bloco anteriormente obtido por malloc?","options":["free","remove","close","scanf"],"correct":0,"explanation":"free devolve ao gerenciador de memória o bloco dinâmico que não será mais utilizado.","id":50},{"area":5,"question":"Em uma lista simplesmente ligada, um nó normalmente armazena:","options":["Um dado e um ponteiro para o próximo nó","Somente um índice fixo de vetor","Duas matrizes completas","Apenas o endereço do primeiro nó da lista"],"correct":0,"explanation":"Cada nó contém a informação armazenada e um elo, geralmente um ponteiro, para o próximo nó.","id":51},{"area":5,"question":"Em uma lista simplesmente ligada linear, o campo próximo do último nó normalmente contém:","options":["O endereço do primeiro nó, obrigatoriamente","NULL, indicando que não há próximo nó","O tamanho total da memória RAM","O valor do menor elemento"],"correct":1,"explanation":"Em uma lista linear simplesmente ligada, NULL marca o final da sequência.","id":52},{"area":5,"question":"Qual vantagem das listas ligadas é destacada em comparação com vetores?","options":["Inserir ou remover elementos sem deslocar uma sequência inteira de elementos","Acessar qualquer elemento por índice em tempo constante","Não utilizar memória para armazenar os nós","Manter automaticamente todos os elementos ordenados"],"correct":0,"explanation":"Quando a posição do nó ou o nó anterior é conhecido, a alteração pode ser feita ajustando ponteiros, sem deslocar os demais nós.","id":53},{"area":5,"question":"Em uma lista ligada circular, o que caracteriza o último nó?","options":["Seu ponteiro próximo aponta para o primeiro nó da lista","Seu ponteiro próximo aponta sempre para NULL","Ele não possui campo de dados","Ele precisa ser obrigatoriamente o menor valor"],"correct":0,"explanation":"Na lista circular, o último nó liga-se novamente ao primeiro, fechando o ciclo.","id":54},{"area":5,"question":"Por que uma lista ligada é adequada quando a quantidade de elementos não é conhecida antecipadamente?","options":["Porque pode crescer e diminuir por alocação e liberação de nós conforme a necessidade","Porque possui sempre capacidade fixa definida no vetor","Porque não utiliza ponteiros","Porque todos os nós ficam armazenados em uma única variável"],"correct":0,"explanation":"A alocação dinâmica permite criar e liberar nós ao longo da execução, acompanhando o tamanho do conjunto.","id":55},{"area":6,"question":"Qual princípio define o funcionamento de uma pilha?","options":["FIFO - o primeiro a entrar é o primeiro a sair","LIFO - o último a entrar é o primeiro a sair","Acesso aleatório sem ordem","Ordenação automática por valor"],"correct":1,"explanation":"LIFO significa Last In, First Out: a última informação inserida é a primeira removida.","id":56},{"area":6,"question":"Qual operação insere um novo elemento no topo de uma pilha?","options":["POP","PUSH (empilha)","ENQUEUE","DEQUEUE"],"correct":1,"explanation":"PUSH ou Empilha(P, M) coloca um novo elemento no topo da pilha.","id":57},{"area":6,"question":"Qual operação remove o elemento que está no topo da pilha?","options":["POP (desempilha)","PUSH","ENQUEUE","FRONT"],"correct":0,"explanation":"POP ou Desempilha(P) retira o elemento do topo da pilha.","id":58},{"area":6,"question":"O que a operação Topo(P) faz em uma pilha?","options":["Remove todos os elementos da pilha","Consulta o elemento do topo sem removê-lo","Insere um elemento na base","Inverte a ordem de todos os elementos"],"correct":1,"explanation":"Topo(P), também chamada TOP ou PEEK, consulta o elemento mais recente sem retirá-lo.","id":59},{"area":6,"question":"Considere uma pilha vazia. Após PUSH(10), PUSH(20) e PUSH(30), qual elemento será removido primeiro por POP?","options":["10","20","30","Nenhum, pois PUSH não insere dados"],"correct":2,"explanation":"O elemento 30 foi o último inserido e, pelo princípio LIFO, será o primeiro removido.","id":60},{"area":6,"question":"Qual operação abstrata verifica se uma pilha está sem elementos?","options":["Vazia(P)","Ordena(P)","Enfileira(P)","Adjacente(P)"],"correct":0,"explanation":"Vazia(P) consulta se a pilha não contém elementos, permitindo evitar operações de retirada inválidas.","id":61},{"area":6,"question":"Na implementação estática de uma pilha apresentada no guia da Semana 6, qual estrutura é utilizada?","options":["Um vetor com capacidade predefinida","Uma matriz de adjacência","Um grafo direcionado","Um arquivo texto sem índices"],"correct":0,"explanation":"A implementação estática usa vetor e possui um limite de capacidade estabelecido previamente.","id":62},{"area":6,"question":"Na implementação dinâmica de uma pilha com lista ligada, como os elementos são organizados?","options":["Em nós ligados por ponteiros, alocados conforme a necessidade","Em posições fixas de uma matriz de adjacência","Em uma sequência de tamanho imutável","Em uma lista que permite retirar apenas o elemento do meio"],"correct":0,"explanation":"A pilha dinâmica utiliza uma lista ligada, criando nós com alocação dinâmica e manipulando o topo por ponteiros.","id":63},{"area":7,"question":"Qual princípio define o funcionamento de uma fila tradicional?","options":["LIFO - último a entrar, primeiro a sair","FIFO - primeiro a entrar, primeiro a sair","Acesso exclusivo ao elemento do meio","Ordem determinada por uma função hash"],"correct":1,"explanation":"FIFO significa First In, First Out: o primeiro elemento inserido e o primeiro a ser removido.","id":64},{"area":7,"question":"Em uma fila, onde normalmente ocorre a inserção de um novo elemento?","options":["Na frente, onde ocorre a remoção","No final da fila","Em qualquer posição escolhida aleatoriamente","Sempre no centro"],"correct":1,"explanation":"A operação de inserção coloca o novo elemento no final da fila.","id":65},{"area":7,"question":"Em uma fila, de onde normalmente é removido o próximo elemento a ser atendido?","options":["Do final","Da frente (início)","Do meio","Da posição de maior índice, independentemente da ordem"],"correct":1,"explanation":"A remoção ocorre na frente, preservando a ordem de chegada dos elementos.","id":66},{"area":7,"question":"Qual situação cotidiana representa bem o princípio FIFO de uma fila?","options":["Uma pilha de pratos em que o prato de cima sai primeiro","Pessoas aguardando atendimento, na ordem em que chegaram","Uma árvore de diretórios","Uma tabela de espalhamento"],"correct":1,"explanation":"A fila de atendimento segue a ordem de chegada: quem chega primeiro tende a ser atendido primeiro.","id":67},{"area":7,"question":"Qual problema uma fila circular implementada em vetor procura resolver?","options":["O desperdício de posições livres no início do vetor depois de remoções","A impossibilidade de inserir no final","A necessidade de ordenar os elementos a cada operação","A falta de índices numéricos"],"correct":0,"explanation":"A estrutura circular permite que os índices retornem ao início e reutilizem espaços liberados.","id":68},{"area":7,"question":"Em uma fila circular com índices iniciados em 1 e capacidade N, como calcular a próxima posição após o índice k?","options":["k + N","(k mod N) + 1","(k + 1) * N","k - N - 1"],"correct":1,"explanation":"A fórmula (k mod N) + 1 faz o índice avançar e retornar a 1 depois da última posição N.","id":69},{"area":7,"question":"Segundo a representação de fila circular apresentada no Guia da Semana 7, qual condição indica fila cheia?","options":["Frente igual a (final mod N) + 1","Frente igual a zero em qualquer situação","Final sempre igual a N, mesmo após remoções","Todos os elementos possuem o mesmo valor"],"correct":0,"explanation":"Na convenção apresentada no guia, a condição de fila cheia é frente = (final mod N) + 1, evitando sobreposição.","id":70},{"area":7,"question":"Qual é um exemplo de aplicação de filas citado no Guia da Semana 7?","options":["Percurso em-ordem de uma árvore","Spooler de impressão, buffer de transmissão e escalonamento de processos","Cálculo do índice de uma tabela hash","Ordenação por seleção de um vetor"],"correct":1,"explanation":"Filas organizam requisições de impressão, dados em buffers e tarefas que aguardam processamento.","id":71},{"area":8,"question":"Como uma árvore é classificada em relação a vetores, pilhas e filas?","options":["Estrutura não linear, com organização hierárquica","Estrutura linear de uma única dimensão","Estrutura que só pode armazenar caracteres","Tipo especial de tabela hash"],"correct":0,"explanation":"Árvores são estruturas não lineares que organizam os elementos em relações hierárquicas.","id":72},{"area":8,"question":"Qual é o nome do nó que não possui pai em uma árvore?","options":["Folha","Raiz","Aresta","Sublista"],"correct":1,"explanation":"A raiz é o nó inicial da árvore e não possui pai.","id":73},{"area":8,"question":"Como é chamado um nó de árvore que não possui filhos?","options":["Raiz obrigatoriamente","Aresta","Folha","Pivô"],"correct":2,"explanation":"Folhas são nós finais que não possuem filhos.","id":74},{"area":8,"question":"Em uma árvore binária, cada nó pode possuir no máximo quantos filhos?","options":["Um","Dois","Três","Quatro"],"correct":1,"explanation":"Uma árvore binária admite no máximo dois filhos por nó: o esquerdo e o direito.","id":75},{"area":8,"question":"Na implementação de um nó de árvore binária em C, quais campos de ponteiro são usuais para ligar as subárvores?","options":["*esq e *dir","*frente e *final","*topo e *base","*linha e *coluna"],"correct":0,"explanation":"O registro de um nó pode conter o dado e dois ponteiros: um para o filho esquerdo e outro para o direito.","id":76},{"area":8,"question":"Em uma árvore binária de busca (BST) convencional, os valores menores que o valor do nó ficam:","options":["Na subárvore direita","Na subárvore esquerda","Somente nas folhas do nível mais baixo","Em uma fila independente"],"correct":1,"explanation":"Na BST convencional, os valores menores ficam à esquerda e os maiores à direita do nó.","id":77},{"area":8,"question":"Qual é a ordem do percurso em-ordem (in-order) em uma árvore binária?","options":["Raiz, esquerda, direita","Esquerda, raiz, direita","Esquerda, direita, raiz","Direita, raiz, esquerda sempre"],"correct":1,"explanation":"O percurso em-ordem visita primeiro a subárvore esquerda, depois a raiz e por fim a subárvore direita.","id":78},{"area":8,"question":"Qual é a ordem do percurso pré-ordem (pre-order)?","options":["Raiz, esquerda, direita","Esquerda, raiz, direita","Esquerda, direita, raiz","Direita, esquerda, raiz"],"correct":0,"explanation":"No pré-ordem, a raiz é visitada antes das subárvores esquerda e direita.","id":79},{"area":8,"question":"O que pode ocorrer com o custo de busca em uma BST muito desbalanceada, semelhante a uma lista encadeada?","options":["A busca passa a ser sempre O(1)","A busca pode chegar a O(n)","A busca deixa de comparar valores","A árvore se transforma automaticamente em fila circular"],"correct":1,"explanation":"Se a árvore se degenera em uma cadeia, a altura pode crescer proporcionalmente a n, tornando a busca O(n).","id":80},{"area":8,"question":"Qual é a vantagem de uma BST balanceada em relação a uma BST muito desbalanceada?","options":["Mantém altura menor e permite buscas tipicamente em O(log n)","Elimina a necessidade de comparar chaves","Armazena os elementos somente em uma matriz","Garante que todos os nós sejam folhas"],"correct":0,"explanation":"Uma árvore balanceada controla sua altura, permitindo que a busca descarte ramos e tenha custo logarítmico.","id":81},{"area":9,"question":"Qual é a função principal de uma função de espalhamento (hash function)?","options":["Transformar uma chave em um índice da tabela","Ordenar todos os registros em ordem alfabética","Percorrer uma árvore em pós-ordem","Remover automaticamente os valores repetidos"],"correct":0,"explanation":"A função hash calcula uma posição da tabela a partir da chave que se deseja armazenar ou buscar.","id":82},{"area":9,"question":"Pelo método da divisão, usando índices iniciados em zero, qual fórmula representa uma função hash simples?","options":["h(k) = k + m","h(k) = k mod m","h(k) = k * m","h(k) = m - k"],"correct":1,"explanation":"O método da divisão utiliza o resto da divisão da chave k pelo tamanho m da tabela.","id":83},{"area":9,"question":"Uma tabela hash possui tamanho m = 10 e utiliza h(k) = k mod m com índices iniciados em zero. Qual índice recebe a chave 12?","options":["0","1","2","10"],"correct":2,"explanation":"12 mod 10 = 2; portanto, a chave 12 é direcionada ao índice 2.","id":84},{"area":9,"question":"Em uma tabela de tamanho m = 10, utilizando a convenção de índices iniciados em 1, qual fórmula foi apresentada no Guia da Semana 9?","options":["h(k) = (k mod m) + 1","h(k) = ((k - 1) mod m) + 1","h(k) = k * m + 1","h(k) = m - k - 1"],"correct":1,"explanation":"Para índices iniciados em 1, o guia apresenta h(k) = ((k - 1) mod m) + 1.","id":85},{"area":9,"question":"Quando ocorre uma colisão em uma tabela hash?","options":["Quando duas chaves diferentes são direcionadas para o mesmo índice","Quando uma chave é consultada uma única vez","Quando a tabela está vazia","Quando todos os índices são consecutivos"],"correct":0,"explanation":"Colisão ocorre quando chaves distintas produzem a mesma posição na tabela.","id":86},{"area":9,"question":"No tratamento de colisões por encadeamento direto, o que é feito?","options":["Os elementos com o mesmo índice são armazenados em uma lista ligada associada a essa posição","A tabela é apagada e recriada a cada colisão","O valor da chave é convertido em raiz de uma árvore obrigatoriamente","As chaves repetidas são descartadas sem consulta"],"correct":0,"explanation":"No encadeamento, cada posição da tabela referencia uma lista com os elementos que colidiram naquele índice.","id":87},{"area":9,"question":"No endereçamento aberto com teste linear, quando a posição calculada está ocupada, a busca por espaço livre:","options":["Examina posições seguintes de forma sequencial, seguindo o ciclo da tabela","Retorna sempre ao primeiro índice e substitui o valor existente","Abandona imediatamente a inserção","Transforma a tabela em uma pilha"],"correct":0,"explanation":"O teste linear percorre as posições seguintes, com retorno circular ao início, até encontrar uma posição livre.","id":88},{"area":9,"question":"Qual problema pode ser favorecido pelo agrupamento de posições ocupadas no endereçamento aberto linear?","options":["Clustering (agrupamento), que pode aumentar o custo das sondagens","Underflow de uma pilha","Perda da raiz de uma árvore","Inversão da ordem FIFO"],"correct":0,"explanation":"O agrupamento de posições ocupadas pode aumentar o número de sondagens necessárias para inserir ou buscar elementos.","id":89},{"area":9,"question":"Qual recomendação aparece no Guia da Semana 9 para o tamanho da tabela, visando favorecer o espalhamento?","options":["Utilizar sempre o número zero","Escolher, idealmente, um tamanho primo","Escolher apenas números pares múltiplos de dez","Definir o tamanho igual a uma das chaves armazenadas"],"correct":1,"explanation":"O guia recomenda que o tamanho m da tabela seja idealmente primo para favorecer o espalhamento e reduzir colisões em aplicações do método.","id":90},{"area":10,"question":"Na teoria dos grafos, como são chamados os elementos que representam pontos ou entidades?","options":["Vértices","Pivôs","Folhas","Índices de vetor"],"correct":0,"explanation":"Um grafo é composto por vértices e arestas que representam conexões entre eles.","id":91},{"area":10,"question":"Em um grafo, o que representa uma aresta?","options":["Uma conexão entre dois vértices","O endereço de memória de uma variável","A raiz de uma árvore","O tamanho do vetor de adjacência"],"correct":0,"explanation":"A aresta representa uma relação ou ligação entre vértices.","id":92},{"area":10,"question":"Qual diferença caracteriza um grafo direcionado em relação a um não direcionado?","options":["No direcionado, as arestas possuem sentido; no não direcionado, a ligação é mútua","No direcionado não existem vértices","No não direcionado todas as arestas possuem peso negativo","O direcionado só pode ser armazenado em matriz"],"correct":0,"explanation":"Em um digrafo, uma aresta de A para B não implica automaticamente uma aresta de B para A.","id":93},{"area":10,"question":"Qual é uma característica da matriz de adjacência usada para representar um grafo?","options":["Utiliza uma matriz que indica se pares de vértices estão conectados","Armazena cada vértice exclusivamente em uma pilha","Só pode representar grafos sem arestas","Não permite verificar a existência de ligações"],"correct":0,"explanation":"A matriz de adjacência registra as conexões entre pares de vértices, geralmente com valores 0 e 1 ou pesos.","id":94},{"area":10,"question":"Qual é a principal desvantagem da matriz de adjacência destacada no Guia da Semana 10?","options":["Consumo de memória proporcional a V ao quadrado, mesmo em grafos esparsos","Impossibilidade de representar grafos direcionados","Necessidade de alocação de um nó por aresta em uma lista ligada","Impossibilidade de consultar uma conexão diretamente"],"correct":0,"explanation":"A matriz ocupa O(V^2) espaço e pode desperdiçar memória quando há poucas arestas.","id":95},{"area":10,"question":"Na lista de adjacência, como os vizinhos de cada vértice são representados?","options":["Por uma coleção/lista associada a cada vértice, contendo seus vértices adjacentes","Por uma única variável global sem identificação de vértice","Por uma matriz quadrada obrigatória","Por uma pilha que armazena somente o vértice raiz"],"correct":0,"explanation":"A lista de adjacência associa a cada vértice uma lista com seus vizinhos, sendo eficiente para grafos esparsos.","id":96},{"area":10,"question":"Qual estrutura de dados é tipicamente utilizada pela busca em largura (BFS)?","options":["Fila","Pilha","Tabela hash","Árvore de busca binária obrigatória"],"correct":0,"explanation":"A BFS utiliza uma fila para explorar primeiro os vértices da fronteira mais próxima, nível por nível.","id":97},{"area":10,"question":"Qual estrutura de dados é tipicamente utilizada pela busca em profundidade (DFS) em uma versão iterativa?","options":["Fila","Pilha","Fila circular obrigatoriamente","Tabela de espalhamento"],"correct":1,"explanation":"A DFS pode usar uma pilha explícita; na versão recursiva, a pilha de chamadas cumpre esse papel.","id":98},{"area":10,"question":"Por que os algoritmos de busca em grafos mantém um registro de vértices visitados?","options":["Para evitar revisitar vértices indefinidamente e reduzir ciclos na exploração","Para ordenar os vértices em ordem alfabética","Para converter o grafo em uma matriz de inteiros","Para permitir somente arestas direcionadas"],"correct":0,"explanation":"O controle de visitados impede repetições desnecessárias e evita que ciclos provoquem exploração infinita.","id":99},{"area":10,"question":"Qual é o objetivo do algoritmo de Dijkstra em um grafo ponderado?","options":["Encontrar caminhos de menor custo a partir de um vértice de origem, com pesos não negativos","Ordenar os vértices pelo nome","Calcular o número de folhas de uma árvore","Encontrar somente ciclos negativos"],"correct":0,"explanation":"Dijkstra calcula caminhos mínimos a partir de uma origem quando os pesos das arestas são não negativos.","id":100}];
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
const SOUND_STORAGE_KEY = 'edms_sound_preferences_v2';
const soundPrefs = safeRead(SOUND_STORAGE_KEY, { enabled: true, volume: 0.28 });
let audioContext = null;
let masterGain = null;
let audioUnlocked = false;
let openingTimer = null;
let openingStep = 0;

function saveSoundPrefs() { safeWrite(SOUND_STORAGE_KEY, soundPrefs); }
function updateSoundUI() {
  if (soundButton) {
    const enabled = Boolean(soundPrefs.enabled);
    soundButton.classList.toggle('is-on', enabled);
    soundButton.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    soundButton.textContent = enabled ? '♫ Som ligado' : '♫ Som desligado';
    soundButton.setAttribute('aria-label', enabled ? 'Desativar música e efeitos sonoros' : 'Ativar música e efeitos sonoros');
    soundButton.title = enabled
      ? (audioUnlocked ? 'Música e efeitos sonoros ligados' : 'Som ligado; será iniciado na primeira interação com a página')
      : 'Música e efeitos sonoros desligados';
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
    <div class="button-row" style="margin:14px 0"><button class="btn btn-primary" data-action="download-report">↓ Gerar relatório PDF</button><button class="btn btn-secondary" data-action="new-attempt">Novo simulado</button><button class="btn btn-ghost" data-action="home">Menu principal</button></div>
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
      <div class="instruction"><strong>08 · Privacidade</strong><p>Nome, matrícula e histórico permanecem no armazenamento local deste navegador. Para transferir relatórios, use o botão de gerar PDF.</p></div>
      <div class="instruction"><strong>09 · Efeitos sonoros</strong><p>O som começa habilitado por padrão. Por segurança, navegadores móveis liberam áudio somente após a primeira interação do aluno; qualquer toque na tela libera a trilha. O botão no cabeçalho permite desligar ou ligar os sons. A trilha toca no menu inicial e para ao iniciar ou retomar a prova. Respostas corretas e incorretas recebem sinais distintos; o relatório final recebe uma vinheta conforme o desempenho. O volume pode ser ajustado no menu.</p></div>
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
  const safeName = (r.name || 'aluno').replace(/[^\p{L}\p{N}-]+/gu, '_');
  const dateLabel = formatDate(r.completedAt);
  const areaRows = r.areaStats.map(a => `
    <tr><td>${escapeHTML(a.name)}</td><td>${a.correct}/${a.total}</td><td>${a.total ? Math.round(a.correct / a.total * 100) : 0}%</td></tr>`).join('');
  const questionBlocks = r.questions.map((q, i) => {
    const chosen = q.answered ? `${'ABCD'[q.answer]}) ${escapeHTML(q.options[q.answer].text)}` : 'Em branco';
    const correct = `${'ABCD'[q.correctIndex]}) ${escapeHTML(q.options[q.correctIndex].text)}`;
    const status = q.correct ? 'ACERTO' : q.answered ? 'ERRO' : 'EM BRANCO';
    const options = q.options.map((op, j) => {
      const selected = q.answer === j;
      const mark = op.correct ? ' ✓ Resposta correta' : selected ? ' — Sua resposta' : '';
      return `<li class="${op.correct ? 'right' : selected ? 'chosen' : ''}">${'ABCD'[j]}) ${escapeHTML(op.text)}${mark}</li>`;
    }).join('');
    return `<article class="question">
      <div class="qhead"><strong>QUESTÃO ${String(i + 1).padStart(2, '0')} · BANCO #${q.id}</strong><span class="status ${q.correct ? 'good' : q.answered ? 'bad' : 'blank'}">${status}</span></div>
      <p class="area">${escapeHTML(q.areaName || '')}</p><p class="statement">${escapeHTML(q.question)}</p>
      <ul>${options}</ul>
      <div class="feedback"><strong>Sua resposta:</strong> ${chosen}<br><strong>Gabarito:</strong> ${correct}<br><strong>Comentário:</strong> ${escapeHTML(q.explanation)}</div>
    </article>`;
  }).join('');
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Relatorio_ED_Master_Supreme_${safeName}</title>
  <style>
  *{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#17263b;margin:0;background:#eef2f7;font-size:12px;line-height:1.45}.page{max-width:900px;margin:24px auto;padding:34px;background:#fff;box-shadow:0 3px 18px #14243a18}.brand{border-bottom:3px solid #c49a43;padding-bottom:15px;margin-bottom:22px}.brand h1{font-size:22px;letter-spacing:1.5px;margin:0;color:#102b4c}.brand p{margin:3px 0;color:#65748a}.eyebrow{font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:#a17b2d;font-weight:bold}.student{display:grid;grid-template-columns:1fr 1fr;gap:8px 22px;margin:16px 0 22px}.student div{border-bottom:1px solid #e2e8f0;padding:7px 0}.student strong{display:block;color:#64748b;font-size:10px;text-transform:uppercase}.score{display:flex;align-items:center;gap:20px;background:#102b4c;color:white;padding:18px 20px;border-radius:8px;margin:18px 0}.score b{font-size:34px;color:#f3d48c}.score small{display:block;color:#dce5ef}.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0 24px}.metric{border:1px solid #dce3eb;border-radius:6px;padding:10px}.metric b{display:block;font-size:19px;color:#102b4c}.metric span{color:#64748b}.section{margin-top:24px;break-inside:avoid}.section h2{font-size:16px;color:#102b4c;border-bottom:1px solid #d9e1ea;padding-bottom:7px}.performance{color:#526176;margin:0 0 8px}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:8px;border-bottom:1px solid #e4e9ef}th{background:#f1f5f9;color:#334155}.question{border:1px solid #dce3eb;border-radius:6px;padding:13px;margin:12px 0;break-inside:avoid}.qhead{display:flex;justify-content:space-between;gap:10px;color:#102b4c}.status{font-size:9px;font-weight:bold;letter-spacing:.7px}.good{color:#16804a}.bad{color:#b42318}.blank{color:#9a6700}.area{font-size:10px;color:#8a6b2b;margin:5px 0}.statement{font-weight:bold;margin:7px 0}.question ul{list-style:none;padding:0;margin:8px 0}.question li{padding:4px 7px;border-radius:3px;margin:3px 0}.question li.right{background:#eaf6ef;color:#17643c}.question li.chosen{background:#fff0ed;color:#a52b20}.feedback{background:#f5f7fa;border-left:3px solid #c49a43;padding:8px;margin-top:8px;color:#435168}.footer{margin-top:28px;padding-top:10px;border-top:1px solid #dce3eb;color:#718096;text-align:center;font-size:10px}.actions{max-width:900px;margin:14px auto;text-align:center}.actions button{background:#102b4c;color:#fff;border:0;border-radius:6px;padding:12px 20px;font-weight:bold;font-size:14px;cursor:pointer}.hint{font-size:11px;color:#526176;margin-top:8px}
  @media(max-width:600px){.page{margin:0;padding:20px}.student{grid-template-columns:1fr}.metrics{grid-template-columns:repeat(2,1fr)}}
  @media print{body{background:#fff;font-size:10.5px}.page{max-width:none;margin:0;padding:0;box-shadow:none}.actions{display:none}.section,.question{break-inside:avoid}h2{break-after:avoid}.question{page-break-inside:avoid}@page{size:A4;margin:14mm}}
  </style></head><body><div class="actions"><button onclick="window.print()">Salvar / imprimir como PDF</button><div class="hint">Na tela de impressão do Android, selecione “Salvar como PDF”.</div></div>
  <main class="page"><header class="brand"><div class="eyebrow">Relatório individual de avaliação</div><h1>ED MASTER SUPREME</h1><p>Simulado de Estrutura de Dados · UFRPE / UAEADTec · Licenciatura em Computação</p></header>
  <section><div class="eyebrow">Identificação do estudante</div><div class="student"><div><strong>Aluno</strong>${escapeHTML(r.name)}</div><div><strong>Matrícula</strong>${escapeHTML(r.registration || 'Não informada')}</div><div><strong>Data da avaliação</strong>${escapeHTML(dateLabel)}</div><div><strong>Tempo utilizado</strong>${escapeHTML(formatDuration(r.elapsedSeconds))}</div></div></section>
  <section class="score"><div><div class="eyebrow" style="color:#f3d48c">Nota final</div><b>${formatScore(r.score)} <small style="display:inline;font-size:14px">/ 10,00</small></b></div><div>${r.score >= 9 ? 'Excelente desempenho!' : r.score >= 7 ? 'Muito bom! Continue assim.' : r.score >= 5 ? 'Bom resultado. Revise os pontos de atenção.' : 'Continue praticando. A revisão comentada ajudará.'}</div></section>
  <div class="metrics"><div class="metric"><b>${r.correctCount}</b><span>Acertos</span></div><div class="metric"><b>${r.wrongCount}</b><span>Erros</span></div><div class="metric"><b>${r.blankCount}</b><span>Em branco</span></div><div class="metric"><b>${Math.round(r.correctCount / TOTAL_QUESTIONS * 100)}%</b><span>Percentual de acertos</span></div></div>
  <section class="section"><h2>Desempenho por área</h2><table><thead><tr><th>Conteúdo</th><th>Acertos</th><th>Percentual</th></tr></thead><tbody>${areaRows}</tbody></table></section>
  <section class="section"><h2>Gabarito comentado · 20 questões</h2><p class="performance">Cada questão apresenta a alternativa selecionada, a resposta correta e a justificativa correspondente.</p>${questionBlocks}</section>
  <footer class="footer">ED MASTER SUPREME · Relatório gerado localmente no dispositivo do estudante<br>Fim do relatório · Bons estudos!</footer></main></body></html>`;
  const reportWindow = window.open('', '_blank');
  if (!reportWindow) {
    showToast('O navegador bloqueou a janela do relatório. Permita pop-ups e tente novamente.');
    return;
  }
  reportWindow.document.open();
  reportWindow.document.write(html);
  reportWindow.document.close();
  showToast('Relatório preparado. Use “Salvar como PDF” na tela de impressão.');
}

// Navegadores móveis bloqueiam áudio audível até a primeira interação do usuário.
 // A preferência começa ligada; qualquer toque/tecla libera o áudio e inicia a trilha no menu.
let audioUnlockRequested = false;
async function unlockAudioFromGesture(event) {
  if (!soundPrefs.enabled || audioUnlocked) return;
  if (event && event.target && event.target.closest && event.target.closest('#soundButton')) return;
  if (audioUnlockRequested) return;
  audioUnlockRequested = true;
  const unlocked = await unlockAudio();
  audioUnlockRequested = false;
  updateSoundUI();
  if (unlocked && state.view === 'home' && soundPrefs.enabled) startOpeningMusic();
}
document.addEventListener('pointerdown', unlockAudioFromGesture, { passive: true });
document.addEventListener('keydown', unlockAudioFromGesture);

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
      // O feedback sonoro só será emitido ao avançar, após a resposta ficar confirmada.
      currentQuestion.answer = selected;
      persistAttempt(); render();
    }
  } else if (action === 'clear-answer' && state.view === 'exam') {
    state.attempt.questions[state.questionIndex].answer = null; persistAttempt(); render();
  } else if (action === 'previous' && state.view === 'exam' && state.questionIndex > 0) {
    state.questionIndex--; persistAttempt(); render();
  } else if (action === 'next' && state.view === 'exam' && state.questionIndex < TOTAL_QUESTIONS - 1) {
    const confirmedQuestion = state.attempt.questions[state.questionIndex];
    if (confirmedQuestion.answer !== null && confirmedQuestion.answer !== undefined) {
      playAnswerSound(Boolean(confirmedQuestion.options[confirmedQuestion.answer].correct));
    }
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
    if (soundPrefs.enabled) {
      soundPrefs.enabled = false;
      stopOpeningMusic();
      saveSoundPrefs();
      updateSoundUI();
      showToast('Sons desativados.');
      return;
    }
    soundPrefs.enabled = true;
    const unlocked = await unlockAudio();
    saveSoundPrefs();
    updateSoundUI();
    if (!unlocked) {
      showToast('Som ativado. O navegador ainda não liberou a reprodução de áudio.');
      return;
    }
    if (state.view === 'home') startOpeningMusic();
    showToast('Trilha sonora e efeitos ativados.');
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
