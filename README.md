# Bayesian Models for Machine Learning

Course notes and syllabus for an upper-level undergraduate course on probabilistic machine learning.

Most machine learning courses teach you how to use models that already exist. This one is about how they are built. The whole course rests on two ideas. The first is Bayes' rule, which tells us how to update what we believe after seeing data. The second is the evidence lower bound (ELBO), which lets us make that update when the exact calculation is out of reach. Starting from these two ideas, we derive Gaussian processes, uncertainty estimates for neural networks, mixture and topic models, variational autoencoders, diffusion models, and ways of measuring how much to trust a large language model.

Each chapter picks up where the previous one stops. We write the model down, derive its inference step by step, check the result with a few lines of code, and then look at where the method breaks.

## Topics

**Part I. Bayesian foundations.** Prior, likelihood and posterior. Conjugacy and the Beta–Binomial model. Ridge regression as a Gaussian prior, and exact Bayesian linear regression with error bars.

**Part II. Inference and uncertainty.** Gaussian processes and Bayesian optimization. Monte Carlo, MCMC and the Laplace approximation. KL divergence, the ELBO and variational inference. Uncertainty in neural networks: Bayesian neural nets, deep ensembles, MC dropout. Calibration and conformal prediction.

**Part III. Latent variables and VAEs.** Gaussian mixtures and the EM algorithm. Topic models and latent Dirichlet allocation. Probabilistic PCA and the variational autoencoder.

**Part IV. Diffusion and large language models.** Diffusion models derived as hierarchical VAEs. Noise prediction, sampling and guidance. Token probabilities, self-consistency and semantic entropy for detecting hallucinations, and retrieval systems that know when not to answer.

## Background

Students should have taken probability, statistics, linear algebra and an introductory machine learning course. No prior Bayesian statistics or deep learning course is needed; the neural network material we use is covered in class.

## Texts

- B. Moraffah, *Geometry, Probability, and Learning: Foundations of Data Science and Machine Learning*, Vol. I.
- B. Moraffah, *Diffusion Generative Models: Theory, Dynamics, and Scale*, Springer 2027.
- C. Bishop and H. Bishop, *Deep Learning: Foundations and Concepts*, Springer, 2024.

Each chapter of the notes also ends with a list of papers for further reading.

## Instructor

Bahman Moraffah
