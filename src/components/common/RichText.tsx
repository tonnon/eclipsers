import React from 'react';

/** Renders text with #hashtags highlighted. */
const RichText: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(#\w+)/g).map((part, i) =>
      part.startsWith('#') ? (
        <span key={i} className="hashtag">
          {part}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    )}
  </>
);

export default RichText;
