// 扩展主题，允许为个别词条提供 icon 图片以提升识别度
export const extraThemes = [
  {
    key: '形状',
    name: '形状',
    items: [
      { name: '圆形', en: 'circle', emoji: '⭕' },
      { name: '正方形', en: 'square', emoji: '◻️' },
      { name: '三角形', en: 'triangle', emoji: '🔺' },
      { name: '星形', en: 'star', emoji: '⭐' },
      { name: '心形', en: 'heart', emoji: '❤️' },
      { name: '椭圆', en: 'oval', emoji: '🕳️' },
    ]
  },
  {
    key: '职业',
    name: '职业',
    items: [
      { name: '医生', en: 'doctor', emoji: '👩‍⚕️' },
      { name: '老师', en: 'teacher', emoji: '👩‍🏫' },
      { name: '消防员', en: 'firefighter', emoji: '👨‍🚒' },
      { name: '警察', en: 'police', emoji: '👮' },
      { name: '厨师', en: 'chef', emoji: '👩‍🍳' },
      { name: '工程师', en: 'engineer', emoji: '👩‍🔧' },
    ]
  },
  {
    key: '家具',
    name: '家具',
    items: [
      { name: '椅子', en: 'chair', emoji: '🪑' },
      { name: '桌子', en: 'table', emoji: '🛋️' },
      { name: '床', en: 'bed', emoji: '🛏️' },
      { name: '柜子', en: 'cabinet', emoji: '🗄️' },
      { name: '灯', en: 'lamp', emoji: '💡' },
    ]
  },
  {
    key: '城市',
    name: '城市',
    items: [
      { name: '房子', en: 'house', emoji: '🏠' },
      { name: '汽车', en: 'car', emoji: '🚗' },
      { name: '公交车', en: 'bus', emoji: '🚌' },
      { name: '火车', en: 'train', emoji: '🚆' },
      { name: '飞机', en: 'plane', emoji: '✈️' },
      { name: '道路', en: 'road', emoji: '🛣️' },
    ]
  },
  {
    key: '动词',
    name: '动词',
    items: [
      { name: '跑', en: 'run', emoji: '🏃' },
      { name: '跳', en: 'jump', emoji: '🤾' },
      { name: '笑', en: 'laugh', emoji: '😄' },
      { name: '哭', en: 'cry', emoji: '😭' },
      { name: '睡', en: 'sleep', emoji: '😴' },
      { name: '吃', en: 'eat', emoji: '🍽️' },
    ]
  },
  {
    key: '情绪',
    name: '情绪',
    items: [
      { name: '开心', en: 'happy', emoji: '😄' },
      { name: '生气', en: 'angry', emoji: '😠' },
      { name: '害怕', en: 'scared', emoji: '😱' },
      { name: '惊讶', en: 'surprised', emoji: '😮' },
      { name: '难过', en: 'sad', emoji: '😢' },
    ]
  },
  {
    key: '天气',
    name: '天气',
    items: [
      { name: '晴天', en: 'sunny', emoji: '☀️' },
      { name: '阴天', en: 'cloudy', emoji: '☁️' },
      { name: '雨天', en: 'rainy', emoji: '🌧️' },
      { name: '雪', en: 'snow', emoji: '❄️' },
      { name: '风', en: 'wind', emoji: '🌬️' },
      { name: '彩虹', en: 'rainbow', emoji: '🌈' },
    ]
  },
  {
    key: '数字时间',
    name: '数字与时间',
    items: [
      { name: '一', en: 'one', emoji: '1️⃣' },
      { name: '二', en: 'two', emoji: '2️⃣' },
      { name: '三', en: 'three', emoji: '3️⃣' },
      { name: '早上', en: 'morning', emoji: '🌅' },
      { name: '晚上', en: 'night', emoji: '🌃' },
    ]
  },
  {
    key: '科技',
    name: '科技',
    items: [
      { name: '手机', en: 'phone', emoji: '📱' },
      { name: '电脑', en: 'computer', emoji: '💻' },
      { name: '电视', en: 'tv', emoji: '📺' },
      { name: '相机', en: 'camera', emoji: '📷' },
    ]
  },
  {
    key: '运动',
    name: '运动',
    items: [
      { name: '足球', en: 'football', emoji: '⚽' },
      { name: '篮球', en: 'basketball', emoji: '🏀' },
      { name: '游泳', en: 'swimming', emoji: '🏊' },
      { name: '跑步', en: 'running', emoji: '🏃' },
    ]
  },
  {
    key: '蔬菜园',
    name: '蔬菜园',
    items: [
      { name: '西红柿', en: 'tomato', emoji: '🍅' },
      { name: '黄瓜', en: 'cucumber', emoji: '🥒' },
      { name: '胡萝卜', en: 'carrot', emoji: '🥕' },
      { name: '土豆', en: 'potato', emoji: '🥔' },
      { name: '玉米', en: 'corn', emoji: '🌽' },
    ]
  },
  {
    key: '厨房与餐具',
    name: '厨房与餐具',
    items: [
      { name: '锅', en: 'pot', emoji: '🥘' },
      { name: '碗', en: 'bowl', emoji: '🥣' },
      { name: '勺子', en: 'spoon', emoji: '🥄' },
      { name: '叉子', en: 'fork', emoji: '🍴' },
      { name: '盘子', en: 'plate', emoji: '🍽️' },
    ]
  },
  {
    key: '公园设施',
    name: '公园设施',
    items: [
      { name: '滑滑梯', en: 'slide', emoji: '🛝', icon: '/icons/park/slide.svg' },
      { name: '秋千', en: 'swing', emoji: '🎠', icon: '/icons/park/swing.svg' },
      { name: '沙坑', en: 'sandpit', emoji: '🏖️' },
      { name: '喷泉', en: 'fountain', emoji: '⛲' },
      { name: '长椅', en: 'bench', emoji: '🪑' },
    ]
  }
]