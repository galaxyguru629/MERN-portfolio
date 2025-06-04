import { FieldValueData } from "../../types";
import FrontEndSkeleton from "./FrontEndSkeleton";

interface Props {
  frontend: FieldValueData[] | undefined;
}

export default function Development({ frontend }: Props) {
  return (
    <div className="pt-11">
      {frontend ? (
        frontend.map((f) => (
          <div key={f.id} className="mb-7">
            <h3 className="capitalize text-2xl text-gray-300">{f.field}</h3>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mb-4 dark:bg-gray-700">
              <div
                className="bg-blue-500 h-1.5 rounded-full dark:bg-blue-500"
                style={{ width: f.value + "%" }}
              ></div>
            </div>
          </div>
        ))
      ) : (
        <>
          <FrontEndSkeleton />
          <FrontEndSkeleton />
          <FrontEndSkeleton />
          <FrontEndSkeleton />
        </>
      )}
    </div>
  );
}
