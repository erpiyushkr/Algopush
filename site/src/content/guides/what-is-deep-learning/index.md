---
heading: "What is deep learning?"
meta: ["Topics: AI, neural networks", "For complete beginners"]
title: "What is Deep Learning? A Beginner's Guide | Algopush"
description: "Deep learning explained for beginners: neurons, layers, training, loss, backpropagation, CNNs, RNNs and transformers, with drawings and a small code example."
image: "/img/share-deep-learning.png"
published: "2026-02-14"
updated: "2026-12-31"
robots: "index, follow, max-image-preview:large"
---

Try to write rules that recognise a cat in a photo. Pointy ears? So does a fox. Whiskers? Not visible from behind. You would never finish.

Deep learning takes another way. You show a program many photos and tell it which ones contain a cat. The program changes its own numbers until its answers become good. Nobody writes the rules.

## The definition

**Deep learning** is a kind of machine learning that uses neural networks with many layers. The network learns from examples how to turn an input, such as a photo, into an output, such as the word "cat".

"Deep" only means that there are many layers. It does not mean that the computer understands more deeply.

## AI, machine learning and deep learning

Each term is a part of the one before it.

| Term | Meaning | Example |
| --- | --- | --- |
| Artificial intelligence | Any program that does something we would call intelligent | A chess program with fixed rules |
| Machine learning | Programs that learn from data | A spam filter |
| Deep learning | Machine learning with many-layered networks | Face recognition, ChatGPT |

## Where you already use it

- Face unlock on your phone
- Searching your photos for "dog"
- Speech to text, and voice assistants
- Google Translate
- Video and music recommendations
- Chat programs such as ChatGPT

It is also used to find signs of disease in medical images, to detect card fraud and to help cars see the road.

## What is inside a neural network

A network is made of small units called **neurons**. A neuron takes some numbers, multiplies each by a **weight**, adds them up, adds one more number called the **bias**, and passes the result on.

<figure class="draw"><svg viewBox="0 0 640 270" role="img" aria-label="A small neural network: three inputs, two hidden layers with four neurons each, and two outputs"><g stroke="#9db8c8" stroke-width="1.5"><line x1="80" y1="69" x2="240" y2="41"/><line x1="80" y1="69" x2="240" y2="97"/><line x1="80" y1="69" x2="240" y2="153"/><line x1="80" y1="69" x2="240" y2="209"/><line x1="80" y1="125" x2="240" y2="41"/><line x1="80" y1="125" x2="240" y2="97"/><line x1="80" y1="125" x2="240" y2="153"/><line x1="80" y1="125" x2="240" y2="209"/><line x1="80" y1="181" x2="240" y2="41"/><line x1="80" y1="181" x2="240" y2="97"/><line x1="80" y1="181" x2="240" y2="153"/><line x1="80" y1="181" x2="240" y2="209"/><line x1="240" y1="41" x2="400" y2="41"/><line x1="240" y1="41" x2="400" y2="97"/><line x1="240" y1="41" x2="400" y2="153"/><line x1="240" y1="41" x2="400" y2="209"/><line x1="240" y1="97" x2="400" y2="41"/><line x1="240" y1="97" x2="400" y2="97"/><line x1="240" y1="97" x2="400" y2="153"/><line x1="240" y1="97" x2="400" y2="209"/><line x1="240" y1="153" x2="400" y2="41"/><line x1="240" y1="153" x2="400" y2="97"/><line x1="240" y1="153" x2="400" y2="153"/><line x1="240" y1="153" x2="400" y2="209"/><line x1="240" y1="209" x2="400" y2="41"/><line x1="240" y1="209" x2="400" y2="97"/><line x1="240" y1="209" x2="400" y2="153"/><line x1="240" y1="209" x2="400" y2="209"/><line x1="400" y1="41" x2="560" y2="97"/><line x1="400" y1="41" x2="560" y2="153"/><line x1="400" y1="97" x2="560" y2="97"/><line x1="400" y1="97" x2="560" y2="153"/><line x1="400" y1="153" x2="560" y2="97"/><line x1="400" y1="153" x2="560" y2="153"/><line x1="400" y1="209" x2="560" y2="97"/><line x1="400" y1="209" x2="560" y2="153"/></g><circle cx="80" cy="69" r="19" fill="#bfe6cf" stroke="#102b41" stroke-width="2"/><circle cx="80" cy="125" r="19" fill="#bfe6cf" stroke="#102b41" stroke-width="2"/><circle cx="80" cy="181" r="19" fill="#bfe6cf" stroke="#102b41" stroke-width="2"/><circle cx="240" cy="41" r="19" fill="#ffd867" stroke="#102b41" stroke-width="2"/><circle cx="240" cy="97" r="19" fill="#ffd867" stroke="#102b41" stroke-width="2"/><circle cx="240" cy="153" r="19" fill="#ffd867" stroke="#102b41" stroke-width="2"/><circle cx="240" cy="209" r="19" fill="#ffd867" stroke="#102b41" stroke-width="2"/><circle cx="400" cy="41" r="19" fill="#ffd867" stroke="#102b41" stroke-width="2"/><circle cx="400" cy="97" r="19" fill="#ffd867" stroke="#102b41" stroke-width="2"/><circle cx="400" cy="153" r="19" fill="#ffd867" stroke="#102b41" stroke-width="2"/><circle cx="400" cy="209" r="19" fill="#ffd867" stroke="#102b41" stroke-width="2"/><circle cx="560" cy="97" r="19" fill="#f59a62" stroke="#102b41" stroke-width="2"/><circle cx="560" cy="153" r="19" fill="#f59a62" stroke="#102b41" stroke-width="2"/><g fill="#13293a" font-size="17" font-weight="600" text-anchor="middle"><text x="80" y="262">Input</text><text x="320" y="262">Hidden layers</text><text x="560" y="262">Output</text></g></svg><figcaption>Every line has a weight. Training changes the weights, not the drawing.</figcaption></figure>

- The **input layer** receives the data, for example the brightness of each pixel.
- The **hidden layers** do the calculations in between.
- The **output layer** gives the answer, for example how likely it is that the photo shows a cat.

A weight says how much one value matters for the next neuron. The bias moves the point at which the neuron becomes active.

In an image network, the first layers often react to edges. Later ones react to shapes, and the last ones to whole objects. Nobody assigns these jobs. They develop during training.

### Activation functions

After adding everything up, a neuron applies a simple function to the result. Without it, many layers together could do no more than a single one.

- **ReLU** keeps positive numbers and turns negative ones into 0.
- **Sigmoid** squeezes any number into the range from 0 to 1.
- **Tanh** squeezes it into the range from −1 to 1.

## How a network learns

At the start, all weights are random and the answers are useless. Then these four steps repeat, often many thousands of times:

1. **Forward pass.** Put in an example and read the answer.
2. **Loss.** Measure how wrong the answer is.
3. **Backpropagation.** Work out, from the last layer back to the first, how much each weight added to the error.
4. **Update.** Change every weight a little in the direction that makes the error smaller. This is called gradient descent.

A **loss function** turns "how wrong" into a number. For predicted amounts, people often use the mean squared error. For choosing between categories, they use cross-entropy.

### The training data

The network can only learn what the examples show. If all your cat photos were taken indoors, it may learn to look for sofas. That is why the choice of data matters as much as the network.

## Kinds of networks

### Feedforward networks

The simplest kind. Data moves from the input to the output in one direction.

### Convolutional networks (CNN)

They are made for images. A small **filter** slides over the picture and reacts to one kind of detail. The network learns the numbers in its filters by itself.

<figure class="draw"><svg viewBox="0 0 640 230" role="img" aria-label="A 3 by 3 filter slides over an image with a bright vertical bar and responds at the edges of the bar"><rect x="20" y="12" width="29" height="29" rx="4" fill="#102b41"/><rect x="51" y="12" width="29" height="29" rx="4" fill="#102b41"/><rect x="82" y="12" width="29" height="29" rx="4" fill="#ffd867"/><rect x="113" y="12" width="29" height="29" rx="4" fill="#ffd867"/><rect x="144" y="12" width="29" height="29" rx="4" fill="#102b41"/><rect x="175" y="12" width="29" height="29" rx="4" fill="#102b41"/><rect x="20" y="43" width="29" height="29" rx="4" fill="#102b41"/><rect x="51" y="43" width="29" height="29" rx="4" fill="#102b41"/><rect x="82" y="43" width="29" height="29" rx="4" fill="#ffd867"/><rect x="113" y="43" width="29" height="29" rx="4" fill="#ffd867"/><rect x="144" y="43" width="29" height="29" rx="4" fill="#102b41"/><rect x="175" y="43" width="29" height="29" rx="4" fill="#102b41"/><rect x="20" y="74" width="29" height="29" rx="4" fill="#102b41"/><rect x="51" y="74" width="29" height="29" rx="4" fill="#102b41"/><rect x="82" y="74" width="29" height="29" rx="4" fill="#ffd867"/><rect x="113" y="74" width="29" height="29" rx="4" fill="#ffd867"/><rect x="144" y="74" width="29" height="29" rx="4" fill="#102b41"/><rect x="175" y="74" width="29" height="29" rx="4" fill="#102b41"/><rect x="20" y="105" width="29" height="29" rx="4" fill="#102b41"/><rect x="51" y="105" width="29" height="29" rx="4" fill="#102b41"/><rect x="82" y="105" width="29" height="29" rx="4" fill="#ffd867"/><rect x="113" y="105" width="29" height="29" rx="4" fill="#ffd867"/><rect x="144" y="105" width="29" height="29" rx="4" fill="#102b41"/><rect x="175" y="105" width="29" height="29" rx="4" fill="#102b41"/><rect x="20" y="136" width="29" height="29" rx="4" fill="#102b41"/><rect x="51" y="136" width="29" height="29" rx="4" fill="#102b41"/><rect x="82" y="136" width="29" height="29" rx="4" fill="#ffd867"/><rect x="113" y="136" width="29" height="29" rx="4" fill="#ffd867"/><rect x="144" y="136" width="29" height="29" rx="4" fill="#102b41"/><rect x="175" y="136" width="29" height="29" rx="4" fill="#102b41"/><rect x="20" y="167" width="29" height="29" rx="4" fill="#102b41"/><rect x="51" y="167" width="29" height="29" rx="4" fill="#102b41"/><rect x="82" y="167" width="29" height="29" rx="4" fill="#ffd867"/><rect x="113" y="167" width="29" height="29" rx="4" fill="#ffd867"/><rect x="144" y="167" width="29" height="29" rx="4" fill="#102b41"/><rect x="175" y="167" width="29" height="29" rx="4" fill="#102b41"/><rect x="19" y="11" width="93" height="93" rx="6" fill="none" stroke="#f59a62" stroke-width="5"/><rect x="278" y="58" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="292.5" y="78" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">−1</text><rect x="309" y="58" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="323.5" y="78" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">0</text><rect x="340" y="58" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="354.5" y="78" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">1</text><rect x="278" y="89" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="292.5" y="109" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">−1</text><rect x="309" y="89" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="323.5" y="109" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">0</text><rect x="340" y="89" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="354.5" y="109" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">1</text><rect x="278" y="120" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="292.5" y="140" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">−1</text><rect x="309" y="120" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="323.5" y="140" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">0</text><rect x="340" y="120" width="29" height="29" rx="4" fill="#ffe2cc"/><text x="354.5" y="140" text-anchor="middle" font-size="15" font-weight="700" fill="#13293a">1</text><rect x="470" y="28" width="36" height="36" rx="5" fill="#bfe6cf"/><text x="488" y="52" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">3</text><rect x="508" y="28" width="36" height="36" rx="5" fill="#bfe6cf"/><text x="526" y="52" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">3</text><rect x="546" y="28" width="36" height="36" rx="5" fill="#ffcfb0"/><text x="564" y="52" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">−3</text><rect x="584" y="28" width="36" height="36" rx="5" fill="#ffcfb0"/><text x="602" y="52" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">−3</text><rect x="470" y="66" width="36" height="36" rx="5" fill="#bfe6cf"/><text x="488" y="90" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">3</text><rect x="508" y="66" width="36" height="36" rx="5" fill="#bfe6cf"/><text x="526" y="90" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">3</text><rect x="546" y="66" width="36" height="36" rx="5" fill="#ffcfb0"/><text x="564" y="90" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">−3</text><rect x="584" y="66" width="36" height="36" rx="5" fill="#ffcfb0"/><text x="602" y="90" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">−3</text><rect x="470" y="104" width="36" height="36" rx="5" fill="#bfe6cf"/><text x="488" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">3</text><rect x="508" y="104" width="36" height="36" rx="5" fill="#bfe6cf"/><text x="526" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">3</text><rect x="546" y="104" width="36" height="36" rx="5" fill="#ffcfb0"/><text x="564" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">−3</text><rect x="584" y="104" width="36" height="36" rx="5" fill="#ffcfb0"/><text x="602" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">−3</text><rect x="470" y="142" width="36" height="36" rx="5" fill="#bfe6cf"/><text x="488" y="166" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">3</text><rect x="508" y="142" width="36" height="36" rx="5" fill="#bfe6cf"/><text x="526" y="166" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">3</text><rect x="546" y="142" width="36" height="36" rx="5" fill="#ffcfb0"/><text x="564" y="166" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">−3</text><rect x="584" y="142" width="36" height="36" rx="5" fill="#ffcfb0"/><text x="602" y="166" text-anchor="middle" font-size="16" font-weight="700" fill="#13293a">−3</text><g fill="#13293a" font-size="17" font-weight="600" text-anchor="middle"><text x="113" y="222">Image</text><text x="323" y="222">Filter</text><text x="546" y="222">Result</text></g></svg><figcaption>This filter looks for vertical edges. It gives 3 where dark turns bright, and −3 where bright turns dark.</figcaption></figure>

### Recurrent networks (RNN)

They read a sequence one piece at a time and keep a short memory of what came before. They were the usual choice for speech and text. Long texts are difficult for them, and variants called LSTM and GRU were made to help with that.

### Transformers

Introduced in 2017, and used in GPT and BERT. A transformer looks at all words of a text together. A step called **attention** decides, for each word, which other words matter for its meaning. In "The cup fell because it was too close to the edge", attention can connect "it" with "cup".

### Autoencoders and GANs

An autoencoder learns to compress data and restore it, which helps to find unusual cases. A GAN trains two networks against each other: one produces fake images, the other tries to spot them.

## How it differs from normal programming

| Normal program | Deep learning |
| --- | --- |
| A person writes the rules | The rules come from examples |
| The same input gives a result you can trace | It is hard to say why an answer came out |
| Good for exact tasks, such as payroll | Good for fuzzy tasks, such as recognising speech |

People often say that a network works like the brain. The first ideas did come from there, but real neurons and human learning are very different. A child needs a few cats, not thousands.

## Strengths and limits

It works well when there is a lot of data, when the rules are hard to write down, and when a small number of mistakes is acceptable.

It is a poor choice when:

- you have few examples
- you must explain every decision
- a simple method is already good enough
- you cannot pay for the computing time

## How to start learning it

1. Learn basic Python: variables, loops and functions.
2. Learn how a simple model is trained and tested, for example linear regression.
3. Build a small network that recognises handwritten digits.
4. Try a CNN on a set of small images.
5. Read about attention and use a small, finished transformer.
6. Build something you want yourself, such as a classifier for your own photos.

You need some mathematics: vectors, simple derivatives and probability. You can learn it along the way. Google Colab offers free, limited GPU time in the browser.

## A small network in code

This network recognises handwritten digits. Each image has 28 × 28 pixels, and there are 10 possible answers.

**Python (Keras)**

```py
import tensorflow as tf
from tensorflow.keras import layers, models

model = models.Sequential([
    layers.Flatten(input_shape=(28, 28)),   # input layer (flatten 28x28 image)
    layers.Dense(128, activation='relu'),    # hidden layer
    layers.Dense(64, activation='relu'),     # another hidden layer
    layers.Dense(10, activation='softmax')   # output layer (10 digits)
])

model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])

# model.fit(train_images, train_labels, epochs=5)  # training
```

**JavaScript (TensorFlow.js)**

```js
// TensorFlow.js example
const model = tf.sequential();
model.add(tf.layers.flatten({inputShape: [28, 28]}));
model.add(tf.layers.dense({units: 128, activation: 'relu'}));
model.add(tf.layers.dense({units: 64, activation: 'relu'}));
model.add(tf.layers.dense({units: 10, activation: 'softmax'}));

model.compile({
  optimizer: 'adam',
  loss: 'sparseCategoricalCrossentropy',
  metrics: ['accuracy']
});

// await model.fit(xs, ys, {epochs: 5});
```

## Frequently Asked Questions

<details>
<summary>Do I need a lot of mathematics?</summary>

Not to start. To understand training well, you will want some linear algebra and calculus later.

</details>

<details>
<summary>Which programming language should I learn?</summary>

Python. Nearly all courses, examples and libraries use it.

</details>

<details>
<summary>How much data do I need?</summary>

It depends on the task. A common way to need less is transfer learning: you take a network that someone has already trained and adapt it with a smaller set.

</details>

<details>
<summary>What is overfitting?</summary>

The network remembers its training examples instead of learning what they have in common. It then does well in training and badly on new data.

</details>

<details>
<summary>Why do people use GPUs?</summary>

Training is mostly multiplying large tables of numbers. A GPU does many of these multiplications at the same time.

</details>

<details>
<summary>Which libraries are common?</summary>

PyTorch, TensorFlow and Keras. PyTorch is very common in research.

</details>

<details>
<summary>Can I learn it without a computer science degree?</summary>

Yes. You need basic programming, patience and a few projects of your own.

</details>

<details>
<summary>Is ChatGPT deep learning?</summary>

Yes. It is a large transformer that was trained on text.

</details>

## Read Next on Algopush

- [LeetCode roadmap for 2026](/Blog/how-to-crack-leetcode-in-2026-complete-dsa-problem-solving-roadmap.html): a study plan for data structures and algorithms.
- [Sliding window technique](/Blog/sliding-window-technique.html): a first algorithm pattern with code.
