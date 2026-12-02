# Le réseau qui lit les chiffres, avec PyTorch.
# À lancer à côté de digits.csv : python reseau_pytorch.py

import numpy as np
import torch
from torch import nn

data = np.loadtxt("digits.csv", delimiter=",")
images = torch.tensor(data[:, :64] / 16, dtype=torch.float32)   # 64 pixels par image, entre 0 et 1
labels = torch.tensor(data[:, 64], dtype=torch.long)            # le chiffre attendu

train_x, train_y = images[:1500], labels[:1500]   # 1 500 images pour l'entraînement
test_x, test_y = images[1500:], labels[1500:]     # 297 images mises de côté

torch.manual_seed(0)   # la graine, comme random.seed à l'étape 6

model = nn.Sequential(
    nn.Linear(64, 32),
    nn.ReLU(),
    nn.Linear(32, 10),
)

loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.3)

for epoch in range(30):
    for start in range(0, 1500, 20):
        x = train_x[start:start + 20]
        y = train_y[start:start + 20]

        loss = loss_fn(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()

guesses = model(test_x).argmax(dim=1)   # pour chaque image, le chiffre le plus probable
score = (guesses == test_y).float().mean().item()
print(round(100 * score), "% sur les images jamais vues")
