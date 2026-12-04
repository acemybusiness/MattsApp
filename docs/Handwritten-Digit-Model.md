# Local handwritten-digit model v1

Purpose: number-header digits only, never player names or game scores. All predictions remain reviewable suggestions.

Training data: MNIST, downloaded from the TensorFlow Keras dataset distribution at https://storage.googleapis.com/tensorflow/tf-keras-datasets/mnist.npz . The user board was used only for evaluation, not model training. Training used the first 30,000 training examples, sklearn MLPClassifier(hidden_layer_sizes=(96,), max_iter=24, batch_size=256, random_state=23, early_stopping=True, n_iter_no_change=4), 784 normalized grayscale inputs, ReLU hidden units, and 10 softmax outputs. Weights are float32 little-endian base64. Test-set accuracy on the separate 10,000 MNIST test examples was 96.44%; that is not a guarantee of accuracy on board photos.

Browser inference uses existing canvas APIs and JavaScript, with no remote recognition service and no photo uploads. Wider header crops and adaptive ink extraction are separate from the retained printed-header path. Recognition must not replace human review or auto-confirm the number rows. The app combines the model with row uniqueness and cross-row evidence, rejecting unsupported rows.
