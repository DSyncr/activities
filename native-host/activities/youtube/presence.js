/**
 * Syncr Activity: YouTube
 *
 * Rich presence — watch pages, Shorts, live streams,
 * playlists, chapters, and detailed browsing contexts.
 */

const THUMB_QUALITY = {
  mq:     'mqdefault',
  hq:     'hqdefault',
  maxres: 'maxresdefault',
};

const DEFAULT_PREFS = {
  showArtwork:       true,
  artworkSource:     'thumbnail',
  thumbnailQuality:  'hq',
  showProgress:      true,
  showSmallStatus:   true,
  hideWhenPaused:    false,
  titleFirstLayout:  true,
  showPlaylist:      true,
  showChapter:       true,
  showViewCount:     false,
  showVideoButton:   true,
  showChannelButton: true,
  shareBrowsing:     true,
  detailedBrowsing:  true,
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

  if (raw?.premidLayout !== undefined && raw?.titleFirstLayout === undefined) {
    merged.titleFirstLayout = raw.premidLayout !== false && raw.premidLayout !== 'false';
  }

  return merged;
}

function thumbFromVideoId(videoId, quality) {
  if (!videoId) return '';
  const q = THUMB_QUALITY[quality] || THUMB_QUALITY.hq;
  return `https://i.ytimg.com/vi/${videoId}/${q}.jpg`;
}

function resolveThumbnailUrl(data, prefs) {
  if (data.videoId) {
    return thumbFromVideoId(data.videoId, prefs.thumbnailQuality);
  }
  return normalizeUrl(data.thumbnailUrl);
}

function isTruthyLive(value) {
  if (value === true) return true;
  const s = String(value ?? '').trim().toLowerCase();
  if (!s || s === 'false' || s === '0') return false;
  return s === 'live' || /\blive\b/.test(s);
}

function isLiveStream(data) {
  const dur = Number(data.duration);
  if (dur > 0 && isFinite(dur)) return false;
  return isTruthyLive(data.isLive) || isTruthyLive(data.liveBadge);
}

function resolveArtwork(data, prefs) {
  if (!prefs.showArtwork) return null;

  const source = prefs.artworkSource || 'thumbnail';
  if (source === 'logo') {
    return { key: 'youtube_logo', text: 'YouTube' };
  }

  if (source === 'channel') {
    const avatar = normalizeUrl(data.channelAvatarUrl);
    if (avatar) {
      return { url: avatar, text: truncate(data.channelName) || 'Channel' };
    }
    return { key: 'youtube_logo', text: truncate(data.channelName) || 'YouTube' };
  }

  const thumb = resolveThumbnailUrl(data, prefs);
  if (thumb) {
    return { url: thumb, text: truncate(data.title) || 'Video' };
  }

  return { key: 'youtube_logo', text: 'YouTube' };
}

function browsingDetails(data, prefs) {
  const ctx = truncate(data.browsingContext) || 'YouTube';

  if (data.mode === 'search' && data.searchQuery) {
    return prefs.detailedBrowsing
      ? `Searching: ${truncate(data.searchQuery)}`
      : 'Browsing YouTube';
  }

  if (data.mode === 'playlist' && data.playlistTitle) {
    return prefs.detailedBrowsing
      ? `Playlist: ${truncate(data.playlistTitle)}`
      : 'Browsing YouTube';
  }

  if (data.mode === 'channel' && data.channelName) {
    return prefs.detailedBrowsing
      ? truncate(data.channelName)
      : 'Browsing YouTube';
  }

  if (prefs.detailedBrowsing && ctx && ctx !== 'YouTube') {
    return `Browsing ${ctx}`;
  }

  return 'Browsing YouTube';
}

function appendMetaParts(parts, data, prefs) {
  if (prefs.showPlaylist && data.playlistTitle) {
    parts.push(`📋 ${truncate(data.playlistTitle, 48)}`);
  }
  if (prefs.showChapter && data.chapterTitle) {
    parts.push(truncate(data.chapterTitle, 48));
  }
  if (prefs.showViewCount && data.viewCount) {
    parts.push(truncate(data.viewCount, 32));
  }
}

function buildWatchState(data, prefs, channel, isLive, isShorts) {
  const parts = [];

  if (prefs.titleFirstLayout) {
    if (isLive) parts.push('🔴 LIVE');
    else if (data.paused) parts.push('Paused');
    appendMetaParts(parts, data, prefs);
    if (!parts.length) parts.push(channel);
    return parts.join(' · ');
  }

  if (isLive) parts.push('🔴 LIVE');
  else if (data.paused) parts.push('⏸ Paused');
  else if (isShorts) parts.push('Watching Short');
  else parts.push('Watching');

  appendMetaParts(parts, data, prefs);
  return parts.join(' · ');
}

module.exports = {
  id:         'youtube',
  name:       'YouTube',
  clientId:   '1521557457699078214',
  urlPattern: '*://www.youtube.com/*',

  formatPresence(data, syncr) {
    const prefs = resolvePrefs(data._activityPrefs);
    const pageUrl = data.pageUrl?.startsWith('https://') ? data.pageUrl : null;

    if (data.browsing) {
      if (!prefs.shareBrowsing) {
        return null;
      }

      const details = browsingDetails(data, prefs);

      if (data.mode === 'channel') {
        const channel = truncate(data.channelName) || 'YouTube';
        const builder = syncr.presence()
          .watching(channel)
          .details(prefs.detailedBrowsing ? 'Viewing channel' : details);

        if (prefs.detailedBrowsing) {
          builder.state(truncate(data.browsingContext) || 'Channel');
        }

        if (prefs.showSmallStatus) {
          builder.smallStatus('browsing', 'Browsing');
        }

        if (prefs.showArtwork) {
          const avatar = normalizeUrl(data.channelAvatarUrl);
          if (avatar) builder.largeImage(avatar, channel);
          else builder.largeImage('youtube_logo', 'YouTube');
        }

        const channelUrl = normalizeUrl(data.channelUrl);
        if (prefs.showChannelButton && channelUrl) {
          builder.button('View Channel', channelUrl);
        } else if (prefs.showVideoButton && pageUrl) {
          builder.button('Open on YouTube', pageUrl);
        }

        return builder.build();
      }

      const browsing = syncr.browsing({
        type:    syncr.ActivityType.Watching,
        name:    'YouTube',
        logo:    'youtube_logo',
        details,
      });

      return browsing;
    }

    const isLive   = isLiveStream(data);
    const isShorts = !!data.isShorts || data.mode === 'shorts';

    if (prefs.hideWhenPaused && data.paused && !isLive) {
      return null;
    }

    const title   = truncate(data.title) || (isShorts ? 'Short' : 'Unknown Video');
    const channel = truncate(data.channelName) || 'YouTube';
    const name    = isShorts ? `Short: ${title}` : title;

    const details = prefs.titleFirstLayout ? title : channel;
    const state   = buildWatchState(data, prefs, channel, isLive, isShorts);

    const builder = syncr.presence()
      .type(isLive ? syncr.ActivityType.Streaming : syncr.ActivityType.Watching)
      .watching(name)
      .details(details)
      .state(state);

    if (prefs.showSmallStatus) {
      if (isLive) builder.smallStatus('live', 'Live');
      else if (data.paused) builder.smallStatus('paused', 'Paused');
      else builder.smallStatus('playing', isShorts ? 'Short' : 'Watching');
    }

    const art = resolveArtwork(data, prefs);
    if (art?.url) builder.largeImage(art.url, art.text);
    else if (art?.key) builder.largeImage(art.key, art.text);

    if (prefs.showProgress && !isLive && !data.isAd && data.isAd !== 'true') {
      const dur = Number(data.duration);
      if (dur > 0) {
        builder.progressBar(data.currentTime, dur, { paused: data.paused });
      }
    }

    if (prefs.showVideoButton && pageUrl) {
      const label = isLive ? 'Watch Stream' : (isShorts ? 'Watch Short' : 'Watch Video');
      builder.button(label, pageUrl);
    }

    const channelUrl = normalizeUrl(data.channelUrl);
    if (prefs.showChannelButton && channelUrl) {
      builder.button('View Channel', channelUrl);
    }

    return builder.build();
  },
};
