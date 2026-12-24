import type { Element, ElementContent, Root, RootContent } from 'hast';

/**
 * 把 Markdown 註腳變成旁註：拿掉文末的註腳區和文中的編號，
 * 把註腳的內容放到引用它的那一段後面。
 * 如果一段只有註腳編號（例如接在程式碼後面），旁註就屬於上一段。
 */
export function rehypeMarginNotes() {
  return (tree: Root) => {
    const section = tree.children.find(isFootnotes);
    if (!section) return;

    const notes = new Map(footnotes(section).map((note) => [note.properties.id, content(note)]));
    const blocks: RootContent[] = [];

    for (const block of tree.children) {
      if (block === section) continue;

      const remarks = takeReferences(block).flatMap((id) => notes.get(id) ?? []);
      if (remarks.length === 0) {
        blocks.push(block);
        continue;
      }

      if (!isEmptyParagraph(block)) blocks.push(block);
      const previous = blocks.findLast((node) => node.type === 'element');
      if (previous && isRemark(previous)) previous.children.push(...remarks);
      else blocks.push(remark(remarks));
    }

    tree.children = blocks;
  };
}

const isElement = (node: RootContent | undefined): node is Element => node?.type === 'element';

const isFootnotes = (node: RootContent): node is Element =>
  isElement(node) && node.properties.dataFootnotes !== undefined;

const isRemark = (node: Element) => node.tagName === 'aside';

const remark = (children: ElementContent[]): Element => ({
  type: 'element',
  tagName: 'aside',
  properties: { className: ['remark'] },
  children,
});

/** 註腳區是 <section><h2/><ol><li id="…">內容</li></ol></section>。 */
function footnotes(section: Element) {
  const list = section.children.find((node) => isElement(node) && node.tagName === 'ol');
  return list && isElement(list) ? list.children.filter(isElement) : [];
}

/** 註腳的內容，不要「回到文中」的箭頭。 */
function content(note: Element): ElementContent[] {
  remove(note, (node) => node.properties.dataFootnoteBackref !== undefined);
  return note.children.filter(isElement);
}

/** 拿掉一段裡的註腳編號，回傳它們指向的 id。 */
function takeReferences(block: RootContent) {
  const ids: string[] = [];
  if (isElement(block)) {
    remove(block, (node) => {
      const [link] = node.children;
      if (node.tagName !== 'sup' || !isElement(link) || link.properties.dataFootnoteRef === undefined) return false;
      ids.push(String(link.properties.href).slice(1));
      return true;
    });
  }
  return ids;
}

function remove(parent: Element, unwanted: (node: Element) => boolean) {
  parent.children = parent.children.filter((node) => {
    if (!isElement(node)) return true;
    if (unwanted(node)) return false;
    remove(node, unwanted);
    return true;
  });
}

const isEmptyParagraph = (block: RootContent) =>
  isElement(block) &&
  block.tagName === 'p' &&
  block.children.every((node) => node.type === 'text' && node.value.trim() === '');
