# Análise de variância
iris <- datasets::iris
modelo_iris <- lm(Petal.Length ~ Species, data = iris)
print(anova(modelo_iris))

# Visualização dos dados
library(ggplot2)

grafico_iris <- ggplot(iris, aes(x = Species, y = Petal.Length, fill = Species)) +
  geom_boxplot(width = 0.55, outlier.size = 2, colour = "#222222") +
  scale_fill_manual(values = c(
    setosa = "#7355B2", versicolor = "#699480", virginica = "#6279B3"
  )) +
  scale_x_discrete(labels = c(
    setosa = "Iris setosa", versicolor = "Iris versicolor", virginica = "Iris virginica"
  )) +
  labs(x = "Espécies", y = "Comprimento da pétala (cm)") +
  theme_classic(base_size = 15) +
  theme(axis.text.x = element_text(face = "italic", size = 14, colour = "#222222"),
        legend.position = "none")

ggsave("iris-comprimento-petala.svg", plot = grafico_iris,
       device = svglite::svglite, width = 6.2, height = 4.1, units = "in",
       bg = "white")

