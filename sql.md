```

```

## 1️⃣ Sabendo que você tem dois arrays de números inteiros, crie um terceiro array com a junção dos dois anteriores em ordem crescente.

```
export function combineArrays(arr1: number[], arr2: number[]): number[] {
  const combinedArray: number[] = [];

  for (let i = 0; i < arr1.length; i++) {
    combinedArray.push(arr1[i]);
  }

  for (let i = 0; i < arr2.length; i++) {
    combinedArray.push(arr2[i]);
  }

  for (let i = 0; i < combinedArray.length; i++) {
    for (let j = 0; j < combinedArray.length; j++) {
      if (combinedArray[i] < combinedArray[j]) {
        const temp = combinedArray[i];
        combinedArray[i] = combinedArray[j];
        combinedArray[j] = temp;
      }
    }
  }

  return combinedArray;
}

const array1: number[] = [1, 2, 3, 7, 8];
const array2: number[] = [4, 5, 6];
const result = combineArrays(array1, array2);
console.log(result);
```

## 2️⃣ Imagine que você tenha uma tela com duas entradas, uma com o texto e outra com a string a ser encontrada. Monte um algoritmo para encontrar a posição dessa string nesse texto. Caso não encontre, retornar -1.

```
export const positionStrInStr = (word: string, search: string) => {
  let position = -1;

  for (let i = 0; i <= word.length - search.length; i++) {
    let match = true;

    for (let j = 0; j < search.length; j++) {
      if (word[i + j] !== search[j]) {
        match = false;
        break;
      }
    }

    if (match) {
      position = i;
      break;
    }
  }

  return position;
};


const word = "programacao";
const search = "maca";
const position = positionStrInStr(word, search);
console.log(position);

```

## 3️⃣ Dando um número N inteiro, escreva um algoritmo que descreva os N números da sequencia de Fibonacci.

```
export const fibonacci = (n: number): number[] => {
  const fibo: number[] = [];

  if (n <= 0) {
    return fibo;
  }

  fibo[0] = 0;

  if (n === 1) {
    return fibo;
  }

  fibo[1] = 1;

  for (let i = 2; i < n; i++) {
    fibo[i] = fibo[i - 1] + fibo[i - 2];
  }

  return fibo;
};

let N = 10;
const fibo = fibonacci(N);
console.log(fibo);

```

## 4️⃣ Crie uma função ou procedimento que receba uma matriz AxB do tipo numérico e dois parâmetros que indicam o tamanho da matriz A, B. Encontre o maior número dessa matriz.

```
export const largestNumberInMatrix = (matrix: number[][]): number => {
  let largestNumber = matrix[0][0];

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] > largestNumber) {
        largestNumber = matrix[i][j];
      }
    }
  }

  return largestNumber;
};


const matrix: number[][] = [
  [3, 8, 21],
  [5, 10, 9],
];

const largestNumber = largestNumberInMatrix(matrix);
console.log(largestNumber);
```

## 5️⃣ Informando uma entrada numérica N, informe o total da multiplicação de N números primos seguidos.

```
export const multiplicationOfNPrimeNumbers = (n: number): number => {
  let contPrime = 0;
  let nmr = 2;
  let result = 1;
  while (contPrime < n) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(nmr); i++) {
      if (nmr % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      result *= nmr;
      contPrime++;
    }
    nmr++;
  }
  return result;
};


N = 5;

const multiplicationOfNPrime = multiplicationOfNPrimeNumbers(N);
console.log(multiplicationOfNPrime);


```

# Para as questões seguintes, considere a seguinte estrutura de tabela.

- Produto -> Id, descrição, unidade de medida, valor, tamanho em metros quadrados.
- Armazém -> Id, nome, espaço disponível em metros quadrados.
- ProdxArmazem -> IdProduto, IdArmazem, Qtd.

### Produto

- id (PK)
- descrição
- unidade_medida
- valor
- tamanho_m2

### Armazém

- id (PK)
- nome
- espaco_disponivel_m2

### Produto x Armazém

- idProduto (FK)
- idArmazem (FK)
- qtd

```mermaid

erDiagram
    PRODUTO {
        int id PK
        string descricao
        string unidade_medida
        decimal valor
        decimal tamanho_m2
    }

    ARMAZEM {
        int id PK
        string nome
        decimal espaco_disponivel_m2
    }

    PRODUTO_ARMAZEM {
        int idProduto FK
        int idArmazem FK
        int qtd
    }

    PRODUTO ||--o{ PRODUTO_ARMAZEM : possui
    ARMAZEM ||--o{ PRODUTO_ARMAZEM : armazena


```

## Criação das tabelas

```
CREATE TABLE Produto (
    id INT PRIMARY KEY,
    descricao VARCHAR(255),
    unidade_medida VARCHAR(50),
    valor DECIMAL(10,2),
    tamanho_m2 DECIMAL(10,2)
);

CREATE TABLE Armazem (
    id INT PRIMARY KEY,
    nome VARCHAR(255),
    espaco_disponivel_m2 DECIMAL(10,2)
);

CREATE TABLE ProdxArmazem (
    idProduto INT,
    idArmazem INT,
    qtd INT,
    PRIMARY KEY (idProduto, idArmazem),
    FOREIGN KEY (idProduto) REFERENCES Produto(id),
    FOREIGN KEY (idArmazem) REFERENCES Armazem(id)
);

```

## Massa de dados

```

INSERT INTO Produto (id, descricao, unidade_medida, valor, tamanho_m2) VALUES
(1,  'Cimento CP II 50kg',          'Saco',    35.00, 0.50),
(2,  'Areia Média',                 'm3',     120.00, 1.00),
(3,  'Brita 1',                     'm3',     150.00, 1.00),
(4,  'Tijolo Cerâmico 9 furos',     'Unidade',  1.20, 0.02),
(5,  'Bloco de Concreto 14x19',     'Unidade',  3.50, 0.04),
(6,  'Telha Cerâmica',              'Unidade',  2.80, 0.03),
(7,  'Cal Hidratada 20kg',          'Saco',    25.00, 0.40),
(8,  'Argamassa AC I 20kg',         'Saco',    28.00, 0.45),
(9,  'Vergalhão 10mm (barra)',      'Barra',   90.00, 0.10),
(10, 'Porta de Madeira 80cm',       'Unidade', 450.00, 2.10),
(11, 'Tinta Acrílica 18L',          'Lata',   220.00, 0.60),
(12, 'Piso Cerâmico 60x60',         'Caixa',  85.00, 1.20),
(13, 'Rejunte 1kg',                 'Pacote',  9.50, 0.03),
(14, 'Massa Corrida 25kg',          'Balde',   65.00, 0.55),
(15, 'Gesso 40kg',                  'Saco',    42.00, 0.50),
(16, 'Tubulação PVC 50mm',          'Barra',   38.00, 0.08),
(17, 'Fio Elétrico 2.5mm (rolo)',   'Rolo',   180.00, 0.30),
(18, 'Interruptor Simples',         'Unidade', 12.00, 0.01),
(19, 'Tomada 10A',                  'Unidade', 11.00, 0.01),
(20, 'Caixa d’água 1000L',          'Unidade', 520.00, 1.80);


INSERT INTO Armazem (id, nome, espaco_disponivel_m2) VALUES
(1, 'Armazém Central', 1200.00),
(2, 'Armazém Norte',    700.00),
(3, 'Armazém Sul',      900.00),
(4, 'Armazém Leste',    650.00),
(5, 'Armazém Oeste',    800.00),
(6, 'Armazém Cidade Nova', 500.00),
(7, 'Armazém Industrial',  1500.00),
(8, 'Armazém Porto',       1000.00);

INSERT INTO ProdxArmazem (idProduto, idArmazem, qtd) VALUES
-- Produto 1 (Cimento) em vários armazéns
(1, 1, 120),
(1, 2,  80),
(1, 3,  60),
(1, 7, 150),

-- Produto 2 (Areia)
(2, 1,  30),
(2, 4,  25),
(2, 8,  40),

-- Produto 3 (Brita)
(3, 1,  20),
(3, 5,  35),
(3, 7,  50),

-- Produto 4 (Tijolo) em muitos armazéns (para o relatório de “mais armazéns”)
(4, 2, 600),
(4, 3, 350),
(4, 4, 450),
(4, 6, 300),
(4, 8, 500),

-- Produto 5 (Bloco)
(5, 1, 220),
(5, 5, 160),
(5, 7, 300),

-- Produto 6 (Telha)
(6, 3, 280),
(6, 6, 200),
(6, 8, 320),

-- Produto 7 (Cal)
(7, 2,  90),
(7, 4,  70),

-- Produto 8 (Argamassa)
(8, 4, 110),
(8, 1,  95),

-- Produto 11 (Tinta)
(11, 1, 40),
(11, 2, 30),
(11, 5, 25),

-- Produto 12 (Piso)
(12, 3, 60),
(12, 4, 55),
(12, 7, 80),

-- Produto 13 (Rejunte)
(13, 3, 200),
(13, 4, 180),
(13, 6, 150),

-- Produto 14 (Massa Corrida)
(14, 1, 70),
(14, 5, 65),
(14, 7, 90),

-- Produto 15 (Gesso)
(15, 2, 50),
(15, 6, 45),

-- Produto 16 (PVC)
(16, 1, 120),
(16, 8, 100),

-- Produto 17 (Fio)
(17, 7, 60),
(17, 8, 55),

-- Produto 18 (Interruptor)
(18, 2, 140),
(18, 3, 130),

-- Produto 19 (Tomada)
(19, 2, 160),
(19, 3, 150),

-- Produto 20 (Caixa d’água)
(20, 7, 18),
(20, 8, 12);

```

## Total ocupado por armazém

```
SELECT
    a.nome,
    SUM(p.tamanho_m2 * pa.qtd) AS total_ocupado
FROM Armazem a
JOIN ProdxArmazem pa ON a.id = pa.idArmazem
JOIN Produto p ON p.id = pa.idProduto
GROUP BY a.nome;

```

## Procedure – 5 armazéns com maior quantidade de um produto

```
CREATE PROCEDURE Top5ArmazensPorProduto (IN produtoId INT)
BEGIN
    SELECT
        a.nome,
        pa.qtd
    FROM ProdxArmazem pa
    JOIN Armazem a ON a.id = pa.idArmazem
    WHERE pa.idProduto = produtoId
    ORDER BY pa.qtd DESC
    LIMIT 5;
END;

```

## Produtos que estão em mais armazéns

```
SELECT
    p.descricao,
    COUNT(pa.idArmazem) AS total_armazens
FROM Produto p
JOIN ProdxArmazem pa ON p.id = pa.idProduto
GROUP BY p.descricao
ORDER BY total_armazens DESC;

```

## Produtos sem armazém alocado

```
SELECT
    p.descricao
FROM Produto p
LEFT JOIN ProdxArmazem pa ON p.id = pa.idProduto
WHERE pa.idProduto IS NULL;

```

## Armazéns com maior valor financeiro

```
SELECT
    a.nome,
    SUM(pa.qtd * p.valor) AS valor_total
FROM Armazem a
JOIN ProdxArmazem pa ON a.id = pa.idArmazem
JOIN Produto p ON p.id = pa.idProduto
GROUP BY a.nome
ORDER BY valor_total DESC;

```
