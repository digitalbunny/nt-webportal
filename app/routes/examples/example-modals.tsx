import { PencilEditIcon, TrashIcon, UserIcon } from "~/components/icons";
import { SlideOver } from "~/components/slider-over/slide-over";
import { useState } from "react";

import BasicButton from "~/components/buttons/basic-button";
import IconButton from "~/components/buttons/icon-button";
import Modal from "~/components/modal";

const ExampleModals = () => {
    const [modalFirst, setModalFirst] = useState<boolean>(false);
    const [modalSecond, setModalSecond] = useState<boolean>(false);
    const [slideOverOpen, setSlideOverOpen] = useState<boolean>(false);

    return (
        <div>
            <div className="flex flex-wrap gap-4">
                <BasicButton
                    intent="primary"
                    onClick={() => setModalFirst(true)}
                >
                    Basic Modal
                </BasicButton>
                <BasicButton
                    intent="secondary"
                    onClick={() => setModalSecond(true)}
                >
                    Modal with Actions
                </BasicButton>

                <BasicButton
                    intent="ghost"
                    onClick={() => setSlideOverOpen(true)}
                >
                    Slideover
                </BasicButton>
            </div>

            <Modal isOpen={modalFirst} onClose={() => setModalFirst(false)}>
                <Modal.Panel className="w-full md:w-[40rem]">
                    <Modal.Head
                        icon={<UserIcon className="size-6" />}
                        title="Basic Modal"
                        description="Modal description text"
                        onClose={() => setModalFirst(false)}
                    />
                    <Modal.Content className="h-56">Simple Modal</Modal.Content>
                </Modal.Panel>
            </Modal>

            <Modal isOpen={modalSecond} onClose={() => setModalSecond(false)}>
                <Modal.Panel className="w-full md:w-[40rem]">
                    <Modal.Head
                        title="Action Modal"
                        description="Modal description text"
                    >
                        <div className="flex gap-1">
                            <IconButton
                                icon={<PencilEditIcon className="size-4" />}
                            />
                            <IconButton
                                icon={<TrashIcon className="size-4" />}
                            />
                        </div>
                    </Modal.Head>
                    <Modal.Content className="h-56">
                        Actions on modal
                    </Modal.Content>
                </Modal.Panel>
            </Modal>

            <SlideOver open={slideOverOpen} onClose={setSlideOverOpen}>
                <SlideOver.Panel>
                    <SlideOver.Header>
                        <h2>Sliver Over Title</h2>
                    </SlideOver.Header>
                    <SlideOver.Content>
                        <div className="flex flex-col gap-6">
                            <h1 className={"text-xl font-semibold"}>
                                Content To display
                            </h1>
                        </div>
                    </SlideOver.Content>
                    <SlideOver.Footer className={"grid grid-cols-2 gap-6"}>
                        <BasicButton
                            type={"button"}
                            intent="ghost"
                            className={"border-gray-200 bg-gray-200"}
                            onClick={() => setSlideOverOpen(false)}
                        >
                            Close
                        </BasicButton>
                        <BasicButton intent="primary">Submit</BasicButton>
                    </SlideOver.Footer>
                </SlideOver.Panel>
            </SlideOver>
        </div>
    );
};

export default ExampleModals;
