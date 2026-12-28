# B10 Studio · 痛车试衣间

个人离线车贴设计工具。用桌面版 Edge 或 Chrome 打开根目录的 index.html，选择车型和车色，导入图片，调整图层、文字和贴纸，再检查 3D 预览并导出平面图。施工前请按实车复尺并试印。

- mini-tool 是小红书 HTML 版。xhs-widget 保留早期组件源码，不要直接将整个仓库上传到小红书。
- native 包含 Windows 和 Android 封装源码。进入 native 后先运行 node stage.cjs。Windows 构建需要在 win 中准备 WebView2 SDK 的 Core、WinForms 和 x64 Loader DLL。Android 构建所需的 JDK、SDK 和输出目录见 build-android.ps1。安装包和原签名密钥未入库。
- fonts 包含得意黑和 Noto SC 字体，见 fonts/OFL.txt。未包含自用 OPPO 字体。
- matte 包含 BRIA RMBG 1.4 离线模型，仅限非商业使用，具体条款见 matte/credits.txt。三维库许可见 viewer/LICENSE。

此仓库用于个人备份。个人插画和车贴工程单独保存。公开或再分发前请核查第三方素材、模型和字体许可。
