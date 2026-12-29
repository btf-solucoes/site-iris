# GLM gaussiano: comprimento das pétalas por espécie
modelo <- glm(Petal.Length ~ Species, data = datasets::iris, family = gaussian())
summary(modelo)
anova(modelo, test = "F")
# Diagnósticos gráficos
plot(modelo)
