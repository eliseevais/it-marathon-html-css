import styles from './Stage.module.css';

export type TStageListItem = {
    id: number;
    text: string;
};

type TStage = {
    title: string;
    stageList: TStageListItem[];
};

export const Stage = ({ title, stageList }: TStage) => {
    return (
        <section className={styles.root}>
            <div className={styles.wrapper}>
                <div className={styles.content}>
                    <h1 className={styles.title}>{title}</h1>

                    <ul className={styles.list}>
                        {stageList.map((stage) => (
                            <li key={stage.id} className="p1">
                                {stage.text}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.image}></div>
            </div>
        </section>
    );
};
