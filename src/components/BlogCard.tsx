import React from 'react';
import styled from 'styled-components';
import { BlogPost, formatPostDate, getDevtoCoverUrl } from '../utils/devto';
import { ArrowUpRightSVG } from './icons';

const Article = styled.article`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: start;
  gap: var(--spacing-6);
  padding: var(--spacing-6) 0;
  border-bottom: 1px solid var(--border-default);
  cursor: pointer;
  transition: border-color var(--transition-fast);

  &:hover .post-title { color: var(--accent-text); }
  &:hover .post-arrow { color: var(--accent-text); transform: translate(2px, -2px); }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-4);
  }
`;

const PostLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  min-width: 0;
`;

const PostMeta = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  flex-wrap: wrap;
`;

const PostDate = styled.time`
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--text-muted);
  letter-spacing: var(--tracking-wide);
`;

const MetaMark = styled.span`
  width: 4px;
  height: 4px;
  background: var(--border-strong);
  flex-shrink: 0;
`;

const PostTag = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--accent-text);
  letter-spacing: var(--tracking-wide);
`;

const PostTitle = styled.h3`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  line-height: 1.2;
  letter-spacing: var(--tracking-tight);
  transition: color var(--transition-fast);

  @media (max-width: 640px) { font-size: var(--text-xl); }
`;

const PostExcerpt = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  max-width: 64ch;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const PostRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--spacing-3);
  flex-shrink: 0;

  @media (max-width: 640px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }
`;

const PostThumb = styled.div`
  width: var(--blog-thumb-w);
  height: var(--blog-thumb-h);
  border-radius: var(--radius-xs);
  border: 1px solid var(--border-default);
  overflow: hidden;
  background: var(--surface-bg);
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 640px) { width: 124px; height: 52px; }
`;

const PostArrow = styled.span`
  color: var(--text-muted);
  transition: color var(--transition-fast), transform var(--transition-fast);
  display: inline-flex;
`;

interface BlogCardProps {
  post: BlogPost;
  headingAs?: 'h2' | 'h3';
  activeTag?: string | null;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, headingAs = 'h3', activeTag }) => {
  const formattedDate = formatPostDate(post.publishedAt);
  const rawTags = post.tags ?? [];
  const orderedTags = activeTag
    ? [
        ...rawTags.filter(t => t.name === activeTag),
        ...rawTags.filter(t => t.name !== activeTag),
      ]
    : rawTags;
  const displayTags = orderedTags.slice(0, 2);

  return (
    <Article as="a" href={post.url} target="_blank" rel="noopener noreferrer">
      <PostLeft>
        <PostMeta>
          <PostDate dateTime={post.publishedAt}>{formattedDate}</PostDate>
          {displayTags.map(tag => (
            <React.Fragment key={tag.name}>
              <MetaMark aria-hidden="true" />
              <PostTag>#{tag.name}</PostTag>
            </React.Fragment>
          ))}
        </PostMeta>

        <PostTitle as={headingAs} className="post-title">{post.title}</PostTitle>

        {post.brief && <PostExcerpt>{post.brief}</PostExcerpt>}
      </PostLeft>

      <PostRight>
        {post.coverImage?.url && (
          <PostThumb className="post-thumb">
            <img
              src={getDevtoCoverUrl(post.coverImage.url, 288, 120)}
              alt=""
              width={144}
              height={60}
              decoding="sync"
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
            />
          </PostThumb>
        )}
        <PostArrow className="post-arrow" aria-hidden="true">
          <ArrowUpRightSVG size={16} />
        </PostArrow>
      </PostRight>
    </Article>
  );
};

export default BlogCard;
