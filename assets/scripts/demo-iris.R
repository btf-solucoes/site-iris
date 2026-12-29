# Iris — Manual do Cientista
# Exemplo: comprimento das pétalas por espécie (150 observações).
# Execute no R ou RStudio. Instale os pacotes se necessário:
# install.packages(c("ggplot2", "scales", "svglite"))

# Análise de variância
iris <- datasets::iris
modelo_iris <- lm(Petal.Length ~ Species, data = iris)
print(anova(modelo_iris))

# Visualização dos dados
library(ggplot2)

grafico_iris <- ggplot(iris, aes(x = Species, y = Petal.Length, fill = Species)) +
  geom_boxplot(width = 0.55, alpha = 0.25, outlier.shape = NA, linewidth = 0.3, colour = "#222222") +
  # Observações individuais, sem duplicar os pontos extremos
  geom_point(aes(fill = after_scale(scales::alpha(fill, 0.48))), shape = 21, colour = "black", stroke = 0.3, size = 2.3,
             position = position_jitter(width = 0.17, height = 0, seed = 42),
             alpha = 1) +
  scale_fill_manual(values = c(
    setosa = "#9279BC", versicolor = "#68A99A", virginica = "#648FC5"
  )) +
  scale_x_discrete(labels = c(
    setosa = "Iris setosa", versicolor = "Iris versicolor", virginica = "Iris virginica"
  )) +
  scale_y_continuous(breaks = seq(1, 7, by = 1)) +
  labs(x = "Espécies", y = "Comprimento da pétala (cm)") +
  theme_classic(base_size = 15) +
  theme(axis.text.x = element_text(face = "italic", size = 11.2, colour = "#222222"),
        axis.title = element_text(size = 13.5),
        axis.line = element_line(linewidth = 0.3),
        axis.ticks = element_line(linewidth = 0.3),
        legend.position = "none")

print(grafico_iris)

# Exportação vetorial do gráfico para publicação
# O arquivo será salvo no diretório de trabalho (getwd()).
ggsave("iris-comprimento-petala.svg", plot = grafico_iris,
       device = svglite::svglite, width = 6.2, height = 4.1, units = "in",
       bg = "white")

