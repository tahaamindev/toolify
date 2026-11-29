/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="tool-context-menu" id="tool-context-menu" role="menu" aria-hidden="true">
  <button type="button" data-context-action="open">Open</button>
  <button type="button" data-context-action="edit">Edit</button>
  <button type="button" data-context-action="favorite">Add to Favorites</button>
  <button class="danger" type="button" data-context-action="delete">Remove</button>
</div>`;

export default function ToolContextMenu() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
