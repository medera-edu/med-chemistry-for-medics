'use strict';
/* b9: порядок тем за програмою */
(function(){const ord=SECS.flatMap(s=>s.items.flatMap(i=>i.ids||[]));TOPICS.sort((a,b)=>ord.indexOf(a.id)-ord.indexOf(b.id))})();
