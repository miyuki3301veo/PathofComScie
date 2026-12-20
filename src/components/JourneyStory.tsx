import { useState } from 'react';
import type { ReactNode } from 'react';
import type { Post } from '../data/posts';

export default function JourneyStory({ post }: { post: Post }) {
  const [codeCopyStatus, setCodeCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const content = post.content === 'Full content goes here...' ? post.excerpt : post.content;

  const renderPostContent = () => {
    if (!post.inlineSections?.length) return content;

    let remainingContent = content;
    const result: ReactNode[] = [];

    post.inlineSections.forEach((section, sectionIndex) => {
      const insertionIndex = remainingContent.indexOf(section.insertAfter);
      if (insertionIndex === -1) return;

      const afterAnchor = insertionIndex + section.insertAfter.length;
      result.push(remainingContent.slice(0, afterAnchor));
      result.push(
        <figure key={`inline-section-${sectionIndex}`} className="home-post-modal__feature home-post-modal__feature--gallery">
          <h3>{section.title}</h3>
          <div className="home-post-modal__feature-grid">
            {section.images.map((image) => (
              <figure key={image.src} className="home-post-modal__inline-image">
                <img src={image.src} alt={image.alt} />
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </figure>,
      );
      remainingContent = remainingContent.slice(afterAnchor);
    });

    result.push(remainingContent);
    return result;
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCodeCopyStatus('copied');
    } catch {
      setCodeCopyStatus('error');
    }
  };

  return (
    <article className="home-post-modal journey-story" aria-labelledby="journey-story-title">
      <header className="home-post-modal__header">
        <div>
          <span className="home-section-kicker">{post.category} · {post.date}</span>
          <h2 id="journey-story-title">{post.title}</h2>
        </div>
      </header>

      <div className="home-post-modal__content">
        {post.contentImage && (
          <figure className="home-post-modal__feature">
            <h3>{post.contentImage.title}</h3>
            <img src={post.contentImage.src} alt={post.contentImage.alt} />
          </figure>
        )}
        {post.contentImages && (
          <figure className="home-post-modal__feature home-post-modal__feature--gallery">
            <h3>{post.contentImages.title}</h3>
            <div className="home-post-modal__feature-grid">
              {post.contentImages.images.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} />
              ))}
            </div>
          </figure>
        )}
        {post.codePanel && (
          <section className="home-post-code" aria-label={post.codePanel.title}>
            <div className="home-post-code__header">
              <h3>{post.codePanel.title}</h3>
              <button type="button" onClick={() => handleCopyCode(post.codePanel!.code)}>
                {codeCopyStatus === 'copied' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre><code>{post.codePanel.code}</code></pre>
            <p className="home-post-code__status" aria-live="polite">
              {codeCopyStatus === 'copied' && 'Program copied to clipboard.'}
              {codeCopyStatus === 'error' && 'Could not copy. Please select and copy the code manually.'}
            </p>
          </section>
        )}
        {renderPostContent()}
      </div>
    </article>
  );
}
