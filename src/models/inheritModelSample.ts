interface BaseEntity {
    Id: number
}

interface UserEntity extends BaseEntity
{
    Name: string
}

function register<T extends BaseEntity>(user: T): void {
    console.log("Registered entity with Id:", user.Id);
}

// register("");