/**
 * Syncr Activity: YouTube Music
 *
 * Uses Discord activity type 2 (Listening) so Discord shows
 * "Listening to [track]" with a proper progress bar.
 */

const DEFAULT_PREFS = {
  showArtwork:      true,
  artworkSource:    'album',
  showProgress:     true,
  showSmallStatus:  true,
  hideWhenPaused:   false,
  titleFirstLayout: true,
  showAlbum:        true,
  showRichMetadata: true,
  showButton:       true,
  shareBrowsing:    true,
  detailedBrowsing: true,
};

function truncate(text, max = 128) {
  const s = String(text ?? '').trim();
  if (!s) return '';
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}

function normalizeUrl(url) {
  const u = String(url ?? '').trim();
  if (!u) return '';
  if (u.startsWith('https://')) return u;
  if (u.startsWith('http://')) return `https://${u.slice(7)}`;
  if (u.startsWith('//')) return `https:${u}`;
  return '';
}

function resolvePrefs(raw) {
  const merged = { ...DEFAULT_PREFS, ...(raw || {}) };

  for (const [key, def] of Object.entries(DEFAULT_PREFS)) {
    if (typeof def !== 'boolean' || merged[key] === undefined) continue;
    if (typeof merged[key] !== 'boolean') {
      merged[key] = merged[key] !== false && merged[key] !== 'false' && merged[key] !== '0';
    }
  }

  return merged;
}

function resolveListenUrl({ pageUrl, videoId, title, artist }) {
  const id = String(videoId ?? '').trim();
  if (id) return `https://music.youtube.com/watch?v=${id}`;

  const url = String(pageUrl ?? '').trim();
  if (url.includes('watch?v=') && !/\/watch\?v=$/.test(url)) return url;

  const q = [title, artist].filter(Boolean).join(' ').trim();
  if (q) return `https://music.youtube.com/search?q=${encodeURIComponent(q)}`;

  return url.startsWith('https://') ? url : 'https://music.youtube.com/';
}

function albumLabel(album, songTitle) {
  const a = truncate(album);
  if (!a) return '';
  if (a.toLowerCase() === String(songTitle ?? '').trim().toLowerCase()) return '';
  return a;
}

function buildStateText({ paused, album, songTitle }, prefs) {
  const parts = [];
  if (paused) parts.push('⏸ Paused');

  if (prefs.showAlbum) {
    const albumText = albumLabel(album, songTitle);
    if (albumText) parts.push(albumText);
  }

  if (!parts.length) return paused ? 'Paused' : 'Listening';
  return parts.join(' — ');
}

function resolveArtwork(albumArt, songTitle, prefs) {
  if (!prefs.showArtwork) return null;

  if (prefs.artworkSource === 'logo') {
    return { key: 'youtube_music_logo', text: truncate(songTitle) || 'YouTube Music' };
  }

  const art = normalizeUrl(albumArt);
  if (art) {
    return { url: art, text: truncate(songTitle) || 'YouTube Music' };
  }

  return { key: 'youtube_music_logo', text: truncate(songTitle) || 'YouTube Music' };
}

module.exports = {
  id:         'youtube-music',
  name:       'YouTube Music',
  clientId:   '1521199365186785360',
  urlPattern: '*://music.youtube.com/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);

    if (data.browsing) {
      if (!prefs.shareBrowsing) return null;

      return syncr.browsing({
        type:    syncr.ActivityType.Listening,
        name:    'YouTube Music',
        logo:    'youtube_music_logo',
        details: prefs.detailedBrowsing ? 'Browsing YouTube Music' : 'Browsing...',
      });
    }

    if (prefs.hideWhenPaused && data.paused) {
      return null;
    }

    const songTitle  = truncate(data.title)  || 'Unknown Title';
    const artistName = truncate(data.artist) || 'Unknown Artist';
    const listenUrl  = resolveListenUrl({
      pageUrl: data.pageUrl,
      videoId: data.videoId,
      title:   songTitle,
      artist:  artistName,
    });

    const primary = prefs.titleFirstLayout ? songTitle : artistName;
    const details = prefs.titleFirstLayout ? artistName : songTitle;
    const state   = buildStateText(
      { paused: data.paused, album: data.album, songTitle },
      prefs,
    );

    const builder = syncr.presence()
      .listening(primary)
      .details(details)
      .state(state);

    if (prefs.showSmallStatus) {
      builder.smallStatus(
        data.paused ? 'paused' : 'playing',
        data.paused ? 'Paused' : 'Playing',
      );
    }

    const art = resolveArtwork(data.albumArt, songTitle, prefs);
    if (art?.url) builder.largeImage(art.url, art.text);
    else if (art?.key) builder.largeImage(art.key, art.text);

    if (prefs.showProgress) {
      const dur = Number(data.duration);
      if (dur > 0) {
        builder.progressBar(data.currentTime, dur, { paused: data.paused });
      }
    }

    if (prefs.showRichMetadata) {
      const albumName = albumLabel(data.album, songTitle);
      builder.metadata({
        album:    albumName || undefined,
        artist:   artistName,
        title:    songTitle,
        url:      listenUrl,
        imageUrl: normalizeUrl(data.albumArt) || undefined,
      });
    }

    if (prefs.showButton) {
      builder.button('Listen on YouTube Music', listenUrl);
    }

    return builder.build();
  },
};
