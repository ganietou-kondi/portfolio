# Image du site portfolio statique servie par nginx.
FROM nginx:alpine
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html portfolio.css portfolio.js /usr/share/nginx/html/
COPY KONDI_Ganietou.png chat.png code.webp formulaire.png img.png ordure.png /usr/share/nginx/html/
ENV PORT=3000
EXPOSE 3000
