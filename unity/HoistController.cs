using UnityEngine;

public class HoistController : MonoBehaviour
{
    [Min(0.1f)] public float speed = 2f;
    public const float FloorHeight = 3f;
    private float targetY;

    private void Awake()
    {
        targetY = transform.localPosition.y;
    }

    public void CallFloor(int floor)
    {
        int stop = Mathf.Clamp(floor, 1, 3);
        targetY = (stop - 1) * FloorHeight;
    }

    private void Update()
    {
        Vector3 p = transform.localPosition;
        p.y = Mathf.MoveTowards(p.y, targetY, speed * Time.deltaTime);
        transform.localPosition = p;
    }
}
