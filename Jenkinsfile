pipeline{
    agent any

    stages{
        stage("hello world") {
            steps{
                echo "hello world"
            }
        }

        stage("take approval") {
            steps{
                timeout(time: 5, unit : 'MINUTES') {
                    input message : "Do u want to proceed?" , ok : "Proceed"
                }
            }
        }
        stage("finish task") {
            steps{
                echo "task is finished"
            }
        }
    }
}