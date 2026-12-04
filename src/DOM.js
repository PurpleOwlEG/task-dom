export function appendToBody(tag, content, count) {
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < count; index += 1) {
        const element = document.createElement(tag);
        element.textContent = content;
        fragment.append(element);
    }

    document.body.append(fragment);
}

export function generateTree(childrenCount, level) {
    function createNode(depth) {
        const node = document.createElement('div');
        node.className = `item_${depth}`;

        if (depth < level) {
            for (let index = 0; index < childrenCount; index += 1) {
                node.append(createNode(depth + 1));
            }
        }

        return node;
    }

    return createNode(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);

    tree.querySelectorAll('.item_2').forEach((node) => {
        const section = document.createElement('section');
        section.className = node.className;
        section.append(...node.childNodes);
        node.replaceWith(section);
    });

    return tree;
}
