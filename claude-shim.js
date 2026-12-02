/* Cầu nối: cho giao diện gọi tới máy chủ riêng thay vì nền tảng Claude. */
(function () {
  async function api(method, url, body, isForm) {
    const o = { method: method, credentials: 'same-origin', headers: {} };
    if (body !== undefined) {
      if (isForm) o.body = body;
      else { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); }
    }
    const r = await fetch(url, o);
    if (url.indexOf('/api/') === 0 && !(r.headers.get('content-type') || '').includes('json')) {
      const e = new Error('Bản xem thử này chưa có máy chủ nên chưa dùng được đăng nhập, quản lý và video.');
      e.status = 503; e.code = 'no_server'; throw e;
    }
    let j = null;
    try { j = await r.json(); } catch (e) {}
    if (!r.ok) {
      const e = new Error((j && j.error) || ('Lỗi ' + r.status));
      e.status = r.status;
      e.code = r.status === 401 ? 'unauthorized' : r.status === 403 ? 'not_granted' : 'error';
      throw e;
    }
    return j;
  }
  window.__api = api;
  const REG = {};
  const emit = n => (REG[n] || []).forEach(f => f());
  function query(name, ord) {
    return {
      orderBy(f, d) { return query(name, { f: f, d: d || 'asc' }); },
      onSnapshot(cb, err) {
        let alive = true;
        const run = async () => {
          try {
            const j = await api('GET', '/api/docs/' + name);
            const rows = j.docs.map(d => ({ id: d.id, data: () => d.data }));
            if (ord) rows.sort((a, b) => { const x = a.data()[ord.f] || 0, y = b.data()[ord.f] || 0; return ord.d === 'desc' ? y - x : x - y; });
            if (alive) cb({ docs: rows, empty: !rows.length });
          } catch (e) { if (alive && err) err(e); }
        };
        const set = REG[name] || (REG[name] = new Set());
        set.add(run); run();
        const t = setInterval(run, 8000);
        return () => { alive = false; set.delete(run); clearInterval(t); };
      }
    };
  }
  function docRef(c, id) {
    return {
      async get() { const j = await api('GET', '/api/docs/' + c + '/' + encodeURIComponent(id)); return { exists: j.exists, data: () => j.data }; },
      async set(o) { await api('PUT', '/api/docs/' + c + '/' + encodeURIComponent(id), o); emit(c); },
      async delete() { await api('DELETE', '/api/docs/' + c + '/' + encodeURIComponent(id)); emit(c); }
    };
  }
  const db = {
    collection(name) { return Object.assign(query(name), { doc(id) { return docRef(name, id); } }); },
    doc(path) { const p = path.split('/'); return docRef(p[0], p[1]); }
  };
  const assets = {
    async upload(blob) { const f = new FormData(); f.append('file', blob, 'video'); return api('POST', '/api/assets', f, true); },
    async delete(id) { await api('DELETE', '/api/assets/' + id); }
  };
  const downloads = {
    async save(o) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(o.data); a.download = o.filename;
      document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    }
  };
  const user = { async isOwner() { return false; }, async canEdit() { return false; } };
  window.claude = { async use(n) { return n === 'db' ? db : n === 'assets' ? assets : n === 'downloads' ? downloads : n === 'user' ? user : null; } };
})();
