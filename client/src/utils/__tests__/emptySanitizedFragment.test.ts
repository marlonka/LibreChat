import { createConfigHtmlTextSanitizer } from '../configHtml';
import { sanitizeMermaidSvg } from '../mermaid';

jest.mock('dompurify', () => () => ({ sanitize: () => null }));

describe('when DOMPurify cannot produce a document fragment', () => {
  it('returns empty configuration text', () => {
    expect(createConfigHtmlTextSanitizer()('<p>notice</p>')).toBe('');
  });

  it('returns an empty diagram', () => {
    expect(sanitizeMermaidSvg('<svg></svg>')).toBe('');
  });
});
