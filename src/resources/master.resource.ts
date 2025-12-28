export class MasterResource {
    static toList<TEntity>(
        this: new (data: TEntity) => any,
        dataList: TEntity[],
    ) {
        return dataList.map((v) => new this(v));
    }

    static toItem<TEntity>(
        this: new (data: TEntity) => any,
        data: TEntity,
    ) {
        return new this(data);
    }
}
