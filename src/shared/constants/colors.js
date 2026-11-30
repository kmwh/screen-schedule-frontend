export const COLOR_TAGS = [
  { id: 'emerald', name: '캄 세이지', dot: '#5ea881', bg: 'rgba(94, 168, 129, 0.14)', text: '#5ea881' },
  { id: 'teal', name: '민트 틸', dot: '#46a29f', bg: 'rgba(70, 162, 159, 0.14)', text: '#46a29f' },
  { id: 'blue', name: '뮤트 블루', dot: '#5b95cb', bg: 'rgba(91, 149, 203, 0.14)', text: '#5b95cb' },
  { id: 'indigo', name: '딥 인디고', dot: '#6b7cdb', bg: 'rgba(107, 124, 219, 0.14)', text: '#6b7cdb' },
  { id: 'purple', name: '소프트 라벤더', dot: '#9d85cf', bg: 'rgba(157, 133, 207, 0.14)', text: '#9d85cf' },
  { id: 'pink', name: '코지 핑크', dot: '#d8759d', bg: 'rgba(216, 117, 157, 0.14)', text: '#d8759d' },
  { id: 'rose', name: '소프트 로즈', dot: '#d97878', bg: 'rgba(217, 120, 120, 0.14)', text: '#d97878' },
  { id: 'amber', name: '웜 앰버', dot: '#d69b4c', bg: 'rgba(214, 155, 76, 0.14)', text: '#d69b4c' },
  { id: 'olive', name: '올리브 라임', dot: '#8ea851', bg: 'rgba(142, 168, 81, 0.14)', text: '#8ea851' },
  { id: 'slate', name: '어스 슬레이트', dot: '#88929e', bg: 'rgba(136, 146, 158, 0.14)', text: '#88929e' },
];

export const getTagData = (tagId) => {
  return COLOR_TAGS.find((t) => t.id === tagId) || COLOR_TAGS[0];
};
