/**
 * 食物营养数据库
 * 每100g含量：p=蛋白质(g), f=脂肪(g), c=碳水(g)
 */
const foodLibrary = {
    proteins: [
        { name: "鸡胸肉", p: 24, f: 1, c: 0, type: "优质蛋白", methods: "香煎鸡胸、水煮撕丝" },
        { name: "龙利鱼/鳕鱼", p: 18, f: 1, c: 0, type: "优质蛋白", methods: "清蒸鱼片、柠檬煎鱼" },
        { name: "瘦牛肉", p: 20, f: 4, c: 0, type: "红肉补铁", methods: "黑椒牛排、小炒牛肉" },
        { name: "鸡蛋(大号)", p: 13, f: 10, c: 1, type: "全能蛋白", methods: "水煮蛋、虾仁炒蛋" }
    ],
    carbs: [
        { name: "糙米饭", p: 2.6, f: 0.9, c: 23, type: "低GI主食", methods: "直接清蒸" },
        { name: "红薯", p: 1.6, f: 0.2, c: 20, type: "高纤维主食", methods: "烤红薯、蒸红薯" },
        { name: "玉米", p: 4, f: 1.2, c: 19, type: "粗粮", methods: "水煮玉米" },
        { name: "全麦面包", p: 8, f: 1.5, c: 45, type: "便捷主食", methods: "无油烘烤" }
    ],
    vegetables: [
        { name: "西兰花", p: 2.8, f: 0.4, c: 7, type: "膳食纤维", methods: "清炒、焯水凉拌" },
        { name: "菠菜", p: 2.9, f: 0.4, c: 3.6, type: "膳食纤维", methods: "蒜蓉菠菜、拌沙拉" },
        { name: "生菜", p: 1.4, f: 0.2, c: 2.9, type: "膳食纤维", methods: "生食、清炒" },
        { name: "黄瓜", p: 0.7, f: 0.1, c: 3.6, type: "膳食纤维", methods: "凉拌、生食" },
        { name: "芹菜", p: 0.7, f: 0.2, c: 3, type: "膳食纤维", methods: "芹菜炒香干、凉拌" },
        { name: "芦笋", p: 2.2, f: 0.1, c: 3.9, type: "膳食纤维", methods: "清炒芦笋、烤芦笋" },
        { name: "羽衣甘蓝", p: 2.9, f: 0.9, c: 4.4, type: "膳食纤维", methods: "烤羽衣甘蓝、拌沙拉" },
        { name: "四季豆", p: 1.8, f: 0.1, c: 7.1, type: "膳食纤维", methods: "蒜香四季豆、清炒" }
    ]
};
