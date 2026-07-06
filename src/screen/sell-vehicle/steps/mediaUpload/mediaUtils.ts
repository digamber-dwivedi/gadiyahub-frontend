export async function fetchUrlAsFile(
  url: string,
  fileName?: string,
  mime?: string
) {
  const abs = url.startsWith("http") ? url : window.location.origin + url;
  const res = await fetch(abs);
  if (!res.ok) throw new Error(`Failed to fetch ${abs}: ${res.status}`);
  const blob = await res.blob();
  const finalName = fileName ?? (url.split("/").pop() || `file`);
  return new File([blob], finalName, {
    type: mime ?? blob.type,
    lastModified: Date.now(),
  });
}

// trimVideoClient: try to trim using MediaRecorder captureStream; falls back to original file.
export async function trimVideoClient(
  file: File,
  maxSeconds = 60
): Promise<File> {
  // Probe to get duration
  const probeUrl = URL.createObjectURL(file);
  const probe = document.createElement("video");
  probe.preload = "metadata";
  probe.muted = true;
  probe.playsInline = true;
  probe.src = probeUrl;
  document.body.appendChild(probe);

  const duration = await new Promise<number | null>((resolve) => {
    let finished = false;
    const cleanup = () => {
      try {
        probe.pause();
      } catch {}
      try {
        probe.remove();
      } catch {}
      try {
        URL.revokeObjectURL(probeUrl);
      } catch {}
    };
    const done = (val: number | null) => {
      if (finished) return;
      finished = true;
      cleanup();
      resolve(val);
    };

    probe.onloadedmetadata = () => {
      const d = probe.duration;
      done(isFinite(d) ? d : null);
    };
    probe.onerror = () => done(null);
    setTimeout(() => done(null), 10_000);
  });

  if (!duration || duration <= maxSeconds) {
    try {
      URL.revokeObjectURL(probeUrl);
    } catch {}
    return file;
  }

  // Try capturing and recording maxSeconds.
  try {
    const url = URL.createObjectURL(file);
    const videoEl = document.createElement("video");
    videoEl.src = url;
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.crossOrigin = "anonymous";
    videoEl.style.position = "fixed";
    videoEl.style.left = "-9999px";
    document.body.appendChild(videoEl);

    const trimmed: File = await new Promise((resolve) => {
      let fallbackCalled = false;
      const fallback = () => {
        if (fallbackCalled) return;
        fallbackCalled = true;
        try {
          videoEl.pause();
        } catch {}
        try {
          videoEl.remove();
        } catch {}
        try {
          URL.revokeObjectURL(url);
        } catch {}
        resolve(file);
      };

      const onLoaded = async () => {
        const stream = (videoEl as any).captureStream?.() ?? null;
        if (!stream) {
          fallback();
          return;
        }

        // choose a supported mime
        let mime = "video/webm;codecs=vp8";
        if (!MediaRecorder.isTypeSupported(mime)) {
          mime = "video/webm";
          if (!MediaRecorder.isTypeSupported(mime)) {
            fallback();
            return;
          }
        }

        let recorder: MediaRecorder;
        try {
          recorder = new MediaRecorder(stream, {
            mimeType: mime,
            videoBitsPerSecond: 700_000,
          });
        } catch {
          fallback();
          return;
        }

        const chunks: Blob[] = [];
        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size) chunks.push(ev.data);
        };
        recorder.onerror = () => console.warn("recorder error");

        recorder.onstop = () => {
          try {
            const blob = new Blob(chunks, { type: mime });
            const outFile = new File(
              [blob],
              file.name.replace(/\.\w+$/, "") + `_trim.webm`,
              { type: mime, lastModified: Date.now() }
            );
            try {
              videoEl.pause();
            } catch {}
            try {
              videoEl.remove();
            } catch {}
            try {
              URL.revokeObjectURL(url);
            } catch {}
            resolve(outFile);
          } catch {
            fallback();
          }
        };

        try {
          recorder.start(1000);
          await videoEl.play().catch(() => {});
        } catch {
          fallback();
          return;
        }

        setTimeout(() => {
          try {
            if (recorder && recorder.state !== "inactive") recorder.stop();
          } catch {
            fallback();
          }
        }, Math.max(1000, Math.floor(maxSeconds) * 1000) + 500);
      };

      videoEl.onloadedmetadata = onLoaded;
      videoEl.onerror = () => fallback();
      setTimeout(() => fallback(), 20_000);
    });

    return trimmed;
  } catch (err) {
    console.warn("trimVideoClient error:", err);
    return file;
  } finally {
    try {
      URL.revokeObjectURL(probeUrl);
    } catch {}
  }
}
