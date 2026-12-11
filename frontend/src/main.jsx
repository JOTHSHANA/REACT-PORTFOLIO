import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './studio.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { BrowserRouter } from 'react-router-dom';

function Root() {
  useEffect(() => {
    // The page scrolls inside .scroll-div, not the window. AOS only watches
    // window scroll, so animations stay one-way and the observer below reveals
    // elements when they actually enter view.
    AOS.init({
      once: true,
      mirror: false,
      duration: 700,
      offset: 24,
    });

    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
        }
      });
    }, { root: null, threshold: 0.12 });

    const watch = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches('[data-aos]')) reveal.observe(node);
      node.querySelectorAll('[data-aos]').forEach((element) => reveal.observe(element));
    };

    watch(document.body);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => watch(node));
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      reveal.disconnect();
      mutations.disconnect();
    };
  }, []);

  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
