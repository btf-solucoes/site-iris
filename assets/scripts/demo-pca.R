# PCA das quatro medidas morfológicas padronizadas
library(ggplot2)
dados <- datasets::iris
pca <- prcomp(dados[, 1:4], center = TRUE, scale. = TRUE)
# Orientação dos eixos igual à demonstração (sinal arbitrário)
sinal <- c(sign(pca$rotation[3,1]), -sign(pca$rotation[2,2]))
escores <- data.frame(PC1 = pca$x[,1]*sinal[1], PC2 = pca$x[,2]*sinal[2], Especie = dados$Species)
vetores <- data.frame(PC1 = 3*pca$rotation[,1]*sinal[1], PC2 = 3*pca$rotation[,2]*sinal[2], nome = c("Comprimento sépala","Largura sépala","Comprimento pétala","Largura pétala"))
grafico <- ggplot(escores, aes(PC1, PC2)) +
  geom_hline(yintercept=0, linetype=2, colour="grey70") +
  geom_vline(xintercept=0, linetype=2, colour="grey70") +
  geom_point(aes(fill=Especie), shape=21, alpha=.65, size=2, stroke=.3) +
  geom_segment(data=vetores, aes(x=0,y=0,xend=PC1,yend=PC2), inherit.aes=FALSE, arrow=grid::arrow(length=grid::unit(2,"mm"))) +
  geom_text(data=vetores, aes(PC1,PC2,label=nome), inherit.aes=FALSE, vjust=-.7, size=3) +
  scale_fill_manual(values=c(setosa="#9279BC",versicolor="#68A99A",virginica="#648FC5")) +
  labs(x="PC1 (73,0%)",y="PC2 (22,9%)") + coord_equal() + theme_bw() +
  theme(panel.grid=element_blank(),legend.position="bottom")
print(grafico)
