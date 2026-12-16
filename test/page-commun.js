/* Comportements communs : info-bulles, retour en haut, filtre du lexique. */
document.addEventListener('DOMContentLoaded', function () {
    if (window.bootstrap && bootstrap.Tooltip) {
        document.querySelectorAll('[data-tooltip="tooltip"]').forEach(function (el) {
            var label = el.getAttribute('title') || el.getAttribute('data-bs-title') || el.getAttribute('data-original-title');
            if (label) {
                el.setAttribute('title', label);
                el.setAttribute('data-bs-title', label);
            }
            new bootstrap.Tooltip(el);
        });
    }

    var backTop = document.querySelector('.back-top');
    if (backTop) {
        var onScroll = function () {
            backTop.style.display = window.scrollY > 200 ? 'block' : 'none';
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        backTop.addEventListener('click', function (event) {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    var chercher = document.getElementById('chercher');
    var lexique = document.getElementById('lexique');
    var indexListe = document.getElementById('index-liste');

    var normalizeFilter = function (text) {
        return String(text || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    };

    if (chercher && lexique) {
        var applyLexiqueFilter = function () {
            var query = normalizeFilter(chercher.value.trim());
            var firstVisibleHeading = null;
            lexique.querySelectorAll('tr').forEach(function (row) {
                var visible = !query || normalizeFilter(row.textContent).indexOf(query) >= 0;
                row.classList.toggle('d-none', !visible);
            });
            lexique.querySelectorAll('h2[id]').forEach(function (heading) {
                var tableWrap = heading.nextElementSibling;
                if (!tableWrap) return;
                var rows = tableWrap.querySelectorAll('tr');
                if (!rows.length) return;
                var anyVisible = Array.prototype.some.call(rows, function (row) {
                    return !row.classList.contains('d-none');
                });
                heading.classList.toggle('d-none', !!query && !anyVisible);
                tableWrap.classList.toggle('d-none', !!query && !anyVisible);
                if (anyVisible && !firstVisibleHeading) {
                    firstVisibleHeading = heading;
                }
            });
            if (query && firstVisibleHeading) {
                var top =
                    firstVisibleHeading.getBoundingClientRect().top +
                    window.scrollY -
                    80;
                window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
            }
            window.dispatchEvent(new Event('scroll'));
        };
        chercher.addEventListener('input', applyLexiqueFilter);
        chercher.addEventListener('keyup', applyLexiqueFilter);
        chercher.addEventListener('search', applyLexiqueFilter);
    }
    if (chercher && indexListe) {
        var applyIndexFilter = function () {
            var query = normalizeFilter(chercher.value.trim());
            var firstVisibleHeading = null;
            indexListe.querySelectorAll('.list-group-item').forEach(function (item) {
                var visible = !query || normalizeFilter(item.textContent).indexOf(query) >= 0;
                item.classList.toggle('d-none', !visible);
            });
            indexListe.querySelectorAll('h2[id]').forEach(function (heading) {
                var group = heading.nextElementSibling;
                if (!group || !group.classList.contains('list-group')) return;
                var anyVisible = Array.prototype.some.call(
                    group.querySelectorAll('.list-group-item'),
                    function (item) {
                        return !item.classList.contains('d-none');
                    }
                );
                heading.classList.toggle('d-none', !!query && !anyVisible);
                group.classList.toggle('d-none', !!query && !anyVisible);
                if (anyVisible && !firstVisibleHeading) {
                    firstVisibleHeading = heading;
                }
            });
            if (query && firstVisibleHeading) {
                var top =
                    firstVisibleHeading.getBoundingClientRect().top +
                    window.scrollY -
                    80;
                window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
            }
            window.dispatchEvent(new Event('scroll'));
        };
        chercher.addEventListener('input', applyIndexFilter);
        chercher.addEventListener('keyup', applyIndexFilter);
        chercher.addEventListener('search', applyIndexFilter);
    }

    /* Sous-navigation de fiche : rubrique active + ancre dans l'URL */
    var ficheNav = document.getElementById('fiche-nav');
    if (ficheNav) {
        var links = Array.prototype.slice.call(
            ficheNav.querySelectorAll('.nav-link[href^="#"]')
        );
        var sections = links
            .map(function (link) {
                var id = link.getAttribute('href').slice(1);
                var el = document.getElementById(id);
                return el ? { link: link, el: el, id: id } : null;
            })
            .filter(Boolean);
        var navOffset = Math.ceil(ficheNav.getBoundingClientRect().height) + 8;
        var navScroller = ficheNav.querySelector('.fiche-nav-scroll') || ficheNav.querySelector('.nav');

        var syncNavFades = function () {
            if (!navScroller) return;
            var max = navScroller.scrollWidth - navScroller.clientWidth;
            if (max <= 4) {
                navScroller.classList.add('is-at-start', 'is-at-end');
                return;
            }
            var left = navScroller.scrollLeft;
            navScroller.classList.toggle('is-at-start', left <= 8);
            navScroller.classList.toggle('is-at-end', left >= max - 8);
        };

        if (navScroller) {
            navScroller.addEventListener('scroll', syncNavFades, { passive: true });
            window.addEventListener('resize', syncNavFades);
            window.requestAnimationFrame(function () {
                syncNavFades();
            });
        }

        var syncHash = function (href) {
            if (!href || href.charAt(0) !== '#') return;
            if (location.hash === href) return;
            if (history.replaceState) {
                history.replaceState(null, '', href);
            }
        };

        var scrollNavTo = function (activeLink, smooth) {
            var scroller = navScroller || activeLink.closest('.nav');
            if (!scroller || scroller.scrollWidth <= scroller.clientWidth + 1) {
                return;
            }
            var itemLeft = activeLink.offsetLeft;
            var itemRight = itemLeft + activeLink.offsetWidth;
            var viewLeft = scroller.scrollLeft;
            var viewRight = viewLeft + scroller.clientWidth;
            /* Déjà bien visible : ne pas recentrer inutilement */
            if (itemLeft >= viewLeft + 8 && itemRight <= viewRight - 8) {
                syncNavFades();
                return;
            }
            var left =
                itemLeft - (scroller.clientWidth - activeLink.offsetWidth) / 2;
            left = Math.max(
                0,
                Math.min(left, scroller.scrollWidth - scroller.clientWidth)
            );
            if (smooth && typeof scroller.scrollTo === 'function') {
                scroller.scrollTo({ left: left, behavior: 'smooth' });
            } else {
                scroller.scrollLeft = left;
            }
            window.requestAnimationFrame(syncNavFades);
        };

        var lastActive = null;
        var setActive = function (activeLink, fromClick) {
            if (!activeLink) return;
            var changed = activeLink !== lastActive;
            if (changed) {
                lastActive = activeLink;
                links.forEach(function (link) {
                    var on = link === activeLink;
                    link.classList.toggle('active', on);
                    if (on) {
                        link.setAttribute('aria-current', 'page');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
                scrollNavTo(activeLink, !!fromClick);
            }
            syncHash(activeLink.getAttribute('href'));
            if (fromClick) activeLink.blur();
        };

        /* Ligne d'activation juste sous la barre sticky */
        var readingLine = function () {
            navOffset = Math.ceil(ficheNav.getBoundingClientRect().height) + 8;
            return navOffset + 40;
        };

        var pickSection = function () {
            if (!sections.length) return;
            var line = readingLine();
            var current = sections[0];
            var i;
            for (i = 0; i < sections.length; i++) {
                if (sections[i].el.getBoundingClientRect().top <= line) {
                    current = sections[i];
                }
            }
            setActive(current.link, false);
        };

        var ticking = false;
        window.addEventListener(
            'scroll',
            function () {
                if (ticking) return;
                ticking = true;
                window.requestAnimationFrame(function () {
                    pickSection();
                    ticking = false;
                });
            },
            { passive: true }
        );
        window.addEventListener('scrollend', pickSection);
        window.addEventListener('resize', pickSection);

        if (window.IntersectionObserver) {
            var observer = new IntersectionObserver(
                function () {
                    pickSection();
                },
                {
                    root: null,
                    rootMargin: '-15% 0px -60% 0px',
                    threshold: [0, 0.25, 0.5, 1]
                }
            );
            sections.forEach(function (section) {
                observer.observe(section.el);
            });
        }

        links.forEach(function (link) {
            link.addEventListener('click', function (event) {
                var id = link.getAttribute('href').slice(1);
                var target = document.getElementById(id);
                if (!target) return;
                event.preventDefault();
                setActive(link, true);
                navOffset = Math.ceil(ficheNav.getBoundingClientRect().height) + 8;
                var top =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    navOffset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            });
        });

        pickSection();
    }

    /* Index (listes) : rubrique active dans la sidebar / pills mobile */
    var indexNavDesktop = document.getElementById('index-nav');
    var indexNavMobile = document.getElementById('index-nav-mobile');
    if (indexNavDesktop || indexNavMobile) {
        var indexLinks = Array.prototype.slice.call(
            document.querySelectorAll('.index-nav .nav-link[href^="#"]')
        );
        var indexSections = [];
        var seenIds = {};
        indexLinks.forEach(function (link) {
            var id = link.getAttribute('href').slice(1);
            if (seenIds[id]) return;
            var el = document.getElementById(id);
            if (!el) return;
            seenIds[id] = true;
            indexSections.push({ id: id, el: el });
        });

        var indexNavOffset = function () {
            var sticky = null;
            if (indexNavMobile && indexNavMobile.offsetParent !== null) {
                sticky = indexNavMobile;
            } else if (indexNavDesktop && indexNavDesktop.offsetParent !== null) {
                sticky = indexNavDesktop;
            }
            return sticky ? Math.ceil(sticky.getBoundingClientRect().height) + 8 : 8;
        };

        var setIndexActive = function (id, fromClick) {
            if (!id) return;
            indexLinks.forEach(function (link) {
                var on = link.getAttribute('href') === '#' + id;
                link.classList.toggle('active', on);
                if (on) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
            if (location.hash !== '#' + id && history.replaceState) {
                history.replaceState(null, '', '#' + id);
            }
            if (fromClick) {
                indexLinks.forEach(function (link) {
                    if (link.getAttribute('href') === '#' + id) link.blur();
                });
            }
        };

        var pickIndexSection = function () {
            if (!indexSections.length) return;
            var line = indexNavOffset() + 40;
            var current = indexSections[0];
            var i;
            for (i = 0; i < indexSections.length; i++) {
                var sectionEl = indexSections[i].el;
                if (sectionEl.classList.contains('d-none')) continue;
                if (sectionEl.offsetParent === null && sectionEl.style.display === 'none') continue;
                if (getComputedStyle(sectionEl).display === 'none') continue;
                if (sectionEl.getBoundingClientRect().top <= line) {
                    current = indexSections[i];
                }
            }
            setIndexActive(current.id, false);
        };

        var indexTicking = false;
        window.addEventListener(
            'scroll',
            function () {
                if (indexTicking) return;
                indexTicking = true;
                window.requestAnimationFrame(function () {
                    pickIndexSection();
                    indexTicking = false;
                });
            },
            { passive: true }
        );
        window.addEventListener('scrollend', pickIndexSection);
        window.addEventListener('resize', pickIndexSection);

        indexLinks.forEach(function (link) {
            link.addEventListener('click', function (event) {
                var id = link.getAttribute('href').slice(1);
                var target = document.getElementById(id);
                if (!target || target.classList.contains('d-none') || getComputedStyle(target).display === 'none') return;
                event.preventDefault();
                setIndexActive(id, true);
                var top =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    indexNavOffset();
                window.scrollTo({ top: top, behavior: 'smooth' });
            });
        });

        pickIndexSection();
    }
});
