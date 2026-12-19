# 建筑损伤检测资源目录

条目按采集场景分组。代码栏可能指训练实现、数据工具或作者项目页，具体用途见备注。条目已核对公开来源，本库尚未运行第三方实现。明确核对的许可写在备注中，其余按原发布方条款核实。`—` 表示本版未收录对应入口。

## 建筑近景与历史建筑

| 资源 | 场景 | 任务 | 论文 | 数据 | 代码或项目 | 备注 | 损伤类型标签 | 任务标签 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dais 等砌体裂缝 | 砌体表面 | 像素分割 | [论文](https://doi.org/10.1016/j.autcon.2021.103606) | [数据](https://github.com/dimitrisdais/crack_detection_CNN_masonry/tree/main/dataset) | [项目](https://github.com/dimitrisdais/crack_detection_CNN_masonry) | 公开数据为论文数据的子集。仓库提供分割实现。 | 裂缝 | 分割 |
| Historical-crack18-19 | 历史建筑 | 图块二分类 | [论文](https://doi.org/10.1016/j.dib.2022.107865) | [数据](https://data.mendeley.com/datasets/xfk99kpmj9/1) | — | 埃及历史清真寺近景照片切块。 | 裂缝 | 分类 |
| ImageOP-Crack | 历史建筑 | 裂缝识别 | — | [数据](https://data.mendeley.com/datasets/m8f87ztdyw/1) | — | 巴西文化遗产建筑数据，标签格式以数据发布页为准。 | 裂缝 | 识别 |
| HRCDS | 高分辨率混凝土表面 | 损伤分割 | — | [数据](https://data.mendeley.com/datasets/6x4dzzrs2h/1) | — | 适合纳入高分辨率损伤分割实验。 | 裂缝、剥落、混凝土多病害 | 分割 |
| CrackSAM / Facade390 | 建筑立面及其他土木表面 | 像素分割 | [论文](https://doi.org/10.1016/j.conbuildmat.2024.136573) | [数据](https://github.com/KG-TSI-Civil/CrackSAM#datasets) | [项目](https://github.com/KG-TSI-Civil/CrackSAM) | 代码 MIT，Facade390 数据 CC BY 4.0。仓库引用的其他数据各有条款。 | 裂缝 | 分割 |
| Crack–Spalling Segmentation | 建筑表面 | 裂缝与剥落分割 | — | [数据](https://github.com/csongae/Crack-Spalling-Segmentation) | — | 聚合数据包含既有数据、现场采样及合成样本。拆分前核对来源及重复样本。 | 裂缝、剥落 | 分割 |

## 跨场景裂缝基准

| 资源 | 场景 | 任务 | 论文 | 数据 | 代码或项目 | 备注 | 损伤类型标签 | 任务标签 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SDNET2018 | 墙体、桥面与路面 | 图块二分类 | [论文](https://doi.org/10.1016/j.dib.2018.11.015) | [数据](https://digitalcommons.usu.edu/all_datasets/48/) | — | 混凝土有裂缝与无裂缝图块。 | 裂缝 | 分类 |
| DeepCrack（Liu 等） | 多场景表面 | 像素分割 | [论文](https://doi.org/10.1016/j.neucom.2019.01.036) | [数据](https://github.com/yhlleo/DeepCrack) | [项目](https://github.com/yhlleo/DeepSegmentor) | 作者将数据使用限制为非商业研究及教育。 | 裂缝 | 分割 |
| CrackSeg9k | 多来源表面 | 像素分割 | [论文](https://arxiv.org/abs/2208.13054) | [数据](https://github.com/Dhananjay42/crackseg9k) | [项目](https://github.com/Dhananjay42/crackseg9k) | 统一多个来源的标签。与其组成数据集混用时检查泄漏。 | 裂缝 | 分割 |
| OmniCrack30k | 多来源表面 | 像素分割 | [论文](https://openaccess.thecvf.com/content/CVPR2024W/VAND/papers/Benz_OmniCrack30k_A_Benchmark_for_Crack_Segmentation_and_the_Reasonable_Effectiveness_CVPRW_2024_paper.pdf) | [数据](https://github.com/ben-z-original/omnicrack30k) | [项目](https://github.com/ben-z-original/omnicrack30k) | 数据按作者说明申请。核对各组成数据条款。 | 裂缝 | 分割 |
| CrackUDA | 跨场景表面 | 无监督域适应与裂缝分割 | [论文](https://arxiv.org/abs/2412.15637) | — | [项目](https://crackuda.github.io) | 项目页汇总实现和实验资源。可作为跨场景泛化路线。 | 裂缝 | 分割、域适应 |

## 桥梁与混凝土多病害

| 资源 | 场景 | 任务 | 论文 | 数据 | 代码或项目 | 备注 | 损伤类型标签 | 任务标签 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CODEBRIM | 混凝土桥梁 | 多标签图块分类 | [论文](https://arxiv.org/abs/1904.08486) | [数据](https://doi.org/10.5281/zenodo.2620293) | [项目](https://github.com/ccc-frankfurt/meta-learning-CODEBRIM) | 包括裂缝、剥落、露筋、析白及锈斑。原论文主任务为缺陷图块分类。 | 裂缝、剥落、露筋、析白、锈蚀 | 分类 |
| dacl10k | 混凝土桥梁 | 多标签语义分割 | [论文](https://arxiv.org/abs/2309.00460) | [数据](https://cove.thecvf.com/datasets/1012) | [项目](https://github.com/phiyodr/dacl10k-toolkit) | 工具库提供数据读取入口。使用前核对版本与许可。 | 裂缝、剥落、露筋、析白、锈蚀 | 分割 |

## 灾后遥感建筑损伤

| 资源 | 场景 | 任务 | 论文 | 数据 | 代码或项目 | 备注 | 损伤类型标签 | 任务标签 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| xBD / xView2 | 灾前后卫星影像 | 建筑定位与损伤分级 | [论文](https://arxiv.org/abs/1911.09296) | [数据](https://xview2.org/dataset) | [项目](https://github.com/DIUx-xView/xView2_baseline) | 竞赛基线。使用时记录下载的数据版本与划分。 | 灾后建筑损伤 | 定位、损伤分级 |
| ChangeOS | 灾前后卫星影像 | 建筑对象级损伤评估 | [论文](https://courses.ems.psu.edu/geog858/sites/geog858/files/Lesson_01/files/Zheng%202021%20-%20Rapid%20DA%20with%20ML.pdf) | — | [项目](https://github.com/Z-Zheng/ChangeOS) | 复用 xBD 作为数据入口。 | 灾后建筑损伤 | 定位、损伤分级 |
| xBD Strong Baseline | 灾前后卫星影像 | 建筑定位与损伤评估 | [论文](https://arxiv.org/abs/2401.17271) | — | [项目](https://github.com/PaulBorneP/Xview2_Strong_Baseline) | 复用 xBD 作为数据入口。 | 灾后建筑损伤 | 定位、损伤分级 |
| BRIGHT | 多模态灾前后遥感 | 建筑定位与损伤制图 | [论文](https://arxiv.org/abs/2501.06019) | [数据](https://chrx97.com/challenge.html) | [项目](https://github.com/EGAII/BRIGHT) | 涉及光学与 SAR。复现时记录论文数据与挑战赛数据的具体版本。 | 灾后建筑损伤 | 定位、损伤分级、分割 |
