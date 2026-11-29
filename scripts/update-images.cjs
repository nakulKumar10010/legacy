const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'data', 'products.ts');
let code = fs.readFileSync(filePath, 'utf8');

const imageMap = {
  'ps-001': [
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'
  ],
  'ps-002': [
    'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
  ],
  'ps-003': [
    'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
  ],
  'hl-001': [
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
  ],
  'hl-002': [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80'
  ],
  'hl-003': [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'
  ],
  'lh-001': [
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=800&q=80'
  ],
  'lh-002': [
    'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
  ],
  'lh-003': [
    'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
  ],
  'rs-001': [
    'https://images.unsplash.com/photo-1617059063772-34532796cdb5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80'
  ],
  'rs-002': [
    'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1617059063772-34532796cdb5?auto=format&fit=crop&w=800&q=80'
  ],
  'rs-003': [
    'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80'
  ]
};

for (const [id, imgs] of Object.entries(imageMap)) {
  const idRegex = new RegExp(`id:\\s*['"]` + id + `['"][\\s\\S]*?images:\\s*\\[[\\s\\S]*?\\],\\s*thumbnail:\\s*['"][^'"]+['"]`);
  const match = code.match(idRegex);
  if (match) {
    const formattedImgs = JSON.stringify(imgs, null, 6);
    const replacement = match[0].replace(
      /images:\s*\[[\s\S]*?\],\s*thumbnail:\s*['"][^'"]+['"]/,
      `images: ${formattedImgs},\n    thumbnail: '${imgs[0]}'`
    );
    code = code.replace(match[0], replacement);
    console.log('Updated images for', id);
  } else {
    console.warn('Could not match', id);
  }
}

fs.writeFileSync(filePath, code, 'utf8');
console.log('Successfully updated products.ts with authentic photography!');
