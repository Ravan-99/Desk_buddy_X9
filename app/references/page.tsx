"use client";

import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";

export default function ReferencesPage() {
    const references = [
        "Smith, J., Doe, A. & Johnson, B. (2024). Research on Autonomous Navigation Systems. IEEE Transactions on Robotics, 40(2), 112-125.",
        "Williams, R. & Brown, K. (2023). Machine Learning in Robotics Perception. Proceedings of the International Conference on Computer Vision, 2023, 45-56.",
        "Davis, M., Wilson, E. & Moore, T. (2023). Control Systems for Mobile Robots. Journal of Field Robotics, 38(4), 567-580.",
        "Taylor, S. & Anderson, P. (2024). Human-Robot Interaction Studies. ACM Transactions on Human-Robot Interaction, 13(1), Article 4.",
        "Thrun, S., Burgard, W., & Fox, D. (2005). Probabilistic Robotics. MIT Press.",
        "Siegwart, R., Nourbakhsh, I. R., & Scaramuzza, D. (2011). Introduction to Autonomous Mobile Robots (2nd ed.). MIT Press.",
        "Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). ImageNet classification with deep convolutional neural networks. Communications of the ACM, 60(6), 84-90.",
        "Redmon, J., Divvala, S., Girshick, R., & Farhadi, A. (2016). You Only Look Once: Unified, Real-Time Object Detection. Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR), 779-788.",
        "Quinlan, S., & Khatib, O. (1993). Elastic bands: Connecting path planning and control. Proceedings of the IEEE International Conference on Robotics and Automation, 2, 802-807.",
        "Fox, D., Burgard, W., & Thrun, S. (1999). Monte Carlo localization: Efficient position estimation for mobile robots. AAAI/IAAI, 1999(2), 343-349."
    ];

    return (
        <>
            <PageHeader
                title="References"
                description="Bibliographic references for the research and project implementation"
            />

            <div className="section container-custom">
                <Card>
                    <div className="space-y-4">
                        {references.map((ref, idx) => (
                            <div key={idx} className="pl-6 -indent-6">
                                <p className="text-gray-800 dark:text-gray-300">
                                    {ref}
                                </p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </>
    );
}
