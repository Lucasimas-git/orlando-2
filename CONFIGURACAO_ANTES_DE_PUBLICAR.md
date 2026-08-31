# Configuração obrigatória antes de publicar

Este arquivo separa o que já está tecnicamente pronto do que depende de dados
reais do negócio. Não publique informações aproximadas como se fossem oficiais.

## 1. Confirmar atendimento

- [ ] Número oficial do WhatsApp do Franguinn.
- [ ] Número oficial do WhatsApp do Hamburguinn.
- [ ] Horários e dias de atendimento.
- [ ] Bairros, cidades ou raio de entrega.
- [ ] Como o prazo é calculado e comunicado ao cliente.

Cadastre os números como variáveis do GitHub Actions, sem `+`, espaços ou traços:

```text
VITE_WHATSAPP_FRANGUINN=55DDDNUMERO
VITE_WHATSAPP_HAMBURGUINN=55DDDNUMERO
```

## 2. Revisar o cardápio

- [ ] Nome oficial de cada item.
- [ ] Ingredientes e alertas importantes.
- [ ] Preço vigente ou decisão de não exibir preço no site.
- [ ] Fotos correspondentes aos itens descritos.
- [ ] Disponibilidade real de combos e acompanhamentos.

Enquanto essa validação não for feita, o site informa claramente que o conteúdo
é ilustrativo e pede confirmação no canal oficial.

## 3. Configurar o GitHub Pages

1. Envie o projeto para a branch `main`.
2. Abra **Settings → Pages** no repositório.
3. Selecione **GitHub Actions** como origem da publicação.
4. Abra **Actions → Deploy to GitHub Pages** e confirme que todos os testes passaram.
5. Teste Home, Cardápio, Franguinn, Hamburguinn, Sobre e Contato na URL publicada.

Não selecione **Deploy from a branch**: essa opção publica o código-fonte e foi a
causa da página sem CSS e com imagens quebradas mostrada na captura de tela.

## 4. Conferência final

- [ ] Links internos abrem sem erro 404.
- [ ] Botões de WhatsApp abrem a marca correta.
- [ ] Imagens e vídeos carregam em celular e computador.
- [ ] Textos operacionais correspondem ao atendimento real.
- [ ] O workflow mais recente está verde antes de divulgar a URL.
